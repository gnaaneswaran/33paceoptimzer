
"use client";

import React, { useState, useEffect, useRef } from 'react';

const initialDrivers = [
  { id: 'ALO', color: '#006F3A', pos: 0.15, lap: 1, speed: 0, time: 0 },
  { id: 'NOR', color: '#FF7F11', pos: 0, lap: 1, speed: 0, time: 0 },
  { id: 'VER', color: '#0600EF', pos: 0.05, lap: 1, speed: 0, time: 0 },
  { id: 'HAM', color: '#DC0000', pos: 0.1, lap: 1, speed: 0, time: 0 },
  { id: 'LEC', color: '#DC0000', pos: 0.2, lap: 1, speed: 0, time: 0 },
  { id: 'SAI', color: '#005AFF', pos: 0.25, lap: 1, speed: 0, time: 0 }
];

const msToStr = (ms: number) => {
    if (ms === 0) return "-:--.---";
    const totalSeconds = ms / 1000;
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = Math.floor(totalSeconds % 60);
    const milliseconds = Math.floor(ms % 1000);
    return `${minutes.toString().padStart(1, '0')}:${seconds.toString().padStart(2, '0')}.${milliseconds.toString().padStart(3, '0')}`;
}

export default function DashboardPage() {
    const [drivers, setDrivers] = useState(initialDrivers);
    const [running, setRunning] = useState(false);
    const [speedFactor, setSpeedFactor] = useState(1);
    const [isMounted, setIsMounted] = useState(false);
    
    const pathRef = useRef<SVGPathElement>(null);
    const requestRef = useRef<number>();
    const lastUpdate = useRef<number>();
    const lastPositions = useRef(drivers.map(d => ({ id: d.id, pos: d.pos })));

    useEffect(() => {
        setIsMounted(true);
    }, []);

    useEffect(() => {
        if (!isMounted) return;

        const pathLen = pathRef.current?.getTotalLength();
        if (!pathLen) return;

        const render = (now: number) => {
            if (lastUpdate.current === undefined) {
                lastUpdate.current = now;
            }
            const dtMs = now - lastUpdate.current;
            const dt = dtMs / 1000;
            lastUpdate.current = now;

            if (running) {
                const newDriverStates = drivers.map((d, idx) => {
                    let lp = lastPositions.current.find(lp => lp.id === d.id)!;
                    const base = 0.015 + Math.sin((performance.now() / 2000) + idx * 2) * 0.002;
                    let newPos = lp.pos + base * dt * speedFactor;
                    let newLap = d.lap;
                    let newTime = d.time;

                    if (newPos >= 1) {
                        newPos -= 1;
                        newLap += 1;
                        newTime = 85000 + (Math.random() * 5000);
                    }
                    
                    const p = pathRef.current?.getPointAtLength(((newPos % 1 + 1) % 1) * pathLen);
                    const g = document.getElementById(`car-${d.id}`);
                    if (g && p) {
                        g.setAttribute('transform', `translate(${p.x},${p.y})`);
                    }
                    
                    lp.pos = newPos;
                    
                    return { ...d, pos: newPos, lap: newLap, time: newTime };
                });

                newDriverStates.sort((a,b) => (b.lap + a.pos) - (a.lap + a.pos));
                setDrivers(newDriverStates);
            }
            
            requestRef.current = requestAnimationFrame(render);
        };
        
        requestRef.current = requestAnimationFrame(render);
        return () => {
            if (requestRef.current) {
                cancelAnimationFrame(requestRef.current);
            }
        };
    }, [running, speedFactor, isMounted, drivers]);

    const currentLap = isMounted ? Math.max(...drivers.map(d => d.lap)) : 1;

    return (
        <div className="dashboard-app">
            <nav className="dashboard-nav dashboard-panel">
                <h1>Formula 1</h1>
                <div className="dashboard-link active">
                    <div className="dashboard-dot" style={{ background: '#253341' }}>1</div>
                    <div className="dashboard-lbl">Dashboard</div>
                </div>
                <div className="dashboard-link">
                    <div className="dashboard-dot" style={{ background: '#2a3946' }}></div>
                    <div className="dashboard-lbl">Track Map</div>
                </div>
                <div className="dashboard-link">
                    <div className="dashboard-dot" style={{ background: '#2a3946' }}></div>
                    <div className="dashboard-lbl">Standings</div>
                </div>
                <div className="dashboard-link">
                    <div className="dashboard-dot" style={{ background: '#2a3946' }}></div>
                    <div className="dashboard-lbl">Telemetry</div>
                </div>
            </nav>

            <div className="dashboard-content">
                <div className="dashboard-topbar">
                    <div className="dashboard-muted">Circuit de Barcelona-Catalunya · Race</div>
                    <div className="dashboard-controls">
                        <button onClick={() => { setRunning(true); }}>Play</button>
                        <button onClick={() => setRunning(false)} className="dashboard-btn-ghost">Pause</button>
                        <label className="dashboard-muted" style={{ marginLeft: '6px' }}>Speed</label>
                        <input type="range" min="0.25" max="4" step="0.25" value={speedFactor} onChange={(e) => setSpeedFactor(parseFloat(e.target.value))} />
                    </div>
                </div>

                <div className="dashboard-main">
                    <div className="dashboard-list dashboard-panel">
                        {isMounted && drivers.map((d, i) => (
                            <div className="dashboard-driver" key={d.id}>
                                <div className="dashboard-badge" style={{ background: d.color }}>{i + 1}</div>
                                <div style={{ minWidth: '90px' }}>{d.id}</div>
                                <div className="dashboard-muted">L{d.lap}</div>
                                <div className="dashboard-time">{msToStr(d.time)}</div>
                            </div>
                        ))}
                    </div>

                    <div className="dashboard-track-area dashboard-panel">
                        <div className="track-map-header">
                            <div>
                                <div className="track-name">Circuit de Barcelona-Catalunya</div>
                                <div className="dashboard-muted">Montmeló, Spain</div>
                            </div>
                            <div className="lap-counter">
                                Lap <span className="current-lap">{currentLap}</span> / 66
                            </div>
                        </div>
                        <div className="track-map-main">
                           <svg
                                id="trackSVG"
                                preserveAspectRatio="xMidYMid meet"
                                viewBox="0 0 1920 1080"
                            >
                                <path ref={pathRef} d="M 1001 285 L 1002 285 L 1003 284 L 1004 283 L 1005 282 L 1006 282 L 1007 282 L 1008 282 L 1009 282 L 1010 283 L 1011 283 L 1012 284 L 1013 284 L 1014 285 L 1015 285 L 1016 285 L 1017 285 L 1018 285 L 1019 285 L 1020 284 L 1021 284 L 1022 284 L 1023 284 L 1024 283 L 1025 283 L 1026 283 L 1027 282 L 1028 282 L 1029 282 L 1030 281 L 1031 281 L 1032 280 L 1033 280 L 1034 279 L 1035 279 L 1036 278 L 1037 277 L 1038 277 L 1039 276 L 1040 275 L 1041 274 L 1042 273 L 1043 271 L 1044 271 L 1045 270 L 1046 269 L 1047 267 L 1048 266 L 1049 264 L 1050 263 L 1051 261 L 1052 259 L 1053 257 L 1054 255 L 1055 253 L 1056 251 L 1057 249 L 1058 246 L 1059 244 L 1060 241 L 1061 238 L 1062 235 L 1063 232 L 1064 228 L 1065 225 L 1066 221 L 1067 218 L 1068 214 L 1069 211 L 1070 208 L 1071 205 L 1072 202 L 1073 199 L 1074 196 L 1075 194 L 1076 191 L 1077 189 L 1078 186 L 1079 185 L 1080 183 L 1081 182 L 1082 180 L 1083 179 L 1084 177 L 1085 176 L 1086 175 L 1087 174 L 1088 173 L 1089 172 L 1090 171 L 1091 170 L 1092 169 L 1093 169 L 1094 168 L 1095 168 L 1096 167 L 1097 167 L 1098 166 L 1099 166 L 1100 165 L 1101 165 L 1102 165 L 1103 165 L 1104 165 L 1105 165 L 1106 165 L 1107 166 L 1108 166 L 1109 167 L 1110 168 L 1111 168 L 1112 169 L 1113 170 L 1114 171 L 1115 172 L 1116 173 L 1117 175 L 1118 176 L 1119 178 L 1120 180 L 1121 183 L 1122 186 L 1123 190 L 1124 194 L 1125 198 L 1126 203 L 1127 208 L 1128 214 L 1129 220 L 1130 227 L 1131 235 L 1132 243 L 1133 252 L 1134 262 L 1135 273 L 1136 285 L 1137 298 L 1138 312 L 1139 327 L 1140 344 L 1141 362 L 1142 381 L 1143 401 L 1144 422 L 1145 444 L 1146 467 L 1147 489 L 1148 512 L 1149 535 L 1150 557 L 1151 580 L 1152 602 L 1153 623 L 1154 644 L 1155 663 L 1156 681 L 1157 698 L 1158 714 L 1159 729 L 1160 742 L 1161 754 L 1162 764 L 1163 772 L 1164 780 L 1165 784 L 1166 789 L 1167 792 L 1168 795 L 1169 798 L 1170 800 L 1171 802 L 1172 804 L 1173 805 L 1174 807 L 1175 807 L 1176 807 L 1177 807 L 1178 807 L 1179 807 L 1180 807 L 1181 807 L 1182 807 L 1183 807 L 1184 807 L 1185 807 L 1186 807 L 1187 807 L 1188 807 L 1189 807 L 1190 807 L 1191 807 L 1192 807 L 1193 807 L 1194 807 L 1195 807 L 1196 807 L 1197 807 L 1198 807 L 1199 807 L 1200 807 L 1201 807 L 1202 807 L 1203 807 L 1204 807 L 1205 807 L 1206 807 L 1207 807 L 1208 807 L 1209 807 L 1210 807 L 1211 807 L 1212 807 L 1213 807 L 1214 807 L 1215 807 L 1216 807 L 1217 807 L 1218 807 L 1219 807 L 1220 807 L 1221 807 L 1222 807 L 1223 807 L 1224 807 L 1225 807 L 1226 807 L 1227 807 L 1228 807 L 1229 807 L 1230 807 L 1231 807 L 1232 807 L 1233 807 L 1234 807 L 1235 807 L 1236 807 L 1237 807 L 1238 807 L 1239 807 L 1240 807 L 1241 807 L 1242 807 L 1243 807 M 1244 367 L 1245 366 L 1246 367 L 1247 367 L 1248 368 L 1249 368 L 1250 369 L 1251 369 L 1252 370 L 1253 370 L 1254 370 L 1255 370 L 1256 371 L 1257 371 L 1258 372 L 1259 372 L 1260 372 L 1261 372 L 1262 372 L 1263 373 L 1264 373 L 1265 374 L 1266 374 L 1267 375 L 1268 375 L 1269 375 L 1270 376 L 1271 376 L 1272 376 L 1273 377 L 1274 377 L 1275 377 L 1276 378 L 1277 378 L 1278 378 L 1279 379 L 1280 379 L 1281 379 L 1282 380 L 1283 380 L 1284 381 L 1285 381 L 1286 381 L 1287 382 L 1288 382 L 1289 382 L 1290 383 L 1291 383 L 1292 383 L 1293 384 L 1294 384 L 1295 384 L 1296 385 L 1297 385 L 1298 385 L 1299 386 L 1300 386 L 1301 386 L 1302 387 L 1303 387 L 1304 387 L 1305 388 L 1306 388 L 1307 388 L 1308 389 L 1309 389 L 1310 389 L 1311 390 L 1312 390 L 1313 390 L 1314 391 L 1315 391 L 1316 391 L 1317 392 L 1318 392 L 1319 392 L 1320 393 L 1321 393 L 1322 394 L 1323 394 L 1324 394 L 1325 395 L 1326 395 L 1327 395 L 1328 396 L 1329 396 L 1330 396 L 1331 397 L 1332 397 L 1333 398 L 1334 398 L 1335 398 L 1336 399 L 1337 399 L 1338 399 L 1339 400 L 1340 400 L 1341 401 L 1342 401 L 1343 401 L 1344 402 L 1345 402 L 1346 402 L 1347 403 L 1348 403 L 1349 403 L 1350 404 L 1351 404 L 1352 404 L 1353 405 L 1354 405 L 1355 405 L 1356 406 L 1357 406 L 1358 406 L 1359 407 L 1360 407 L 1361 407 L 1362 408 L 1363 408 L 1364 408 L 1365 409 L 1366 409 L 1367 409 L 1368 410 L 1369 410 L 1370 411 L 1371 411 L 1372 411 L 1373 412 L 1374 412 L 1375 412 L 1376 413 L 1377 413 L 1378 413 L 1379 414 L 1380 414 L 1381 414 L 1382 415 L 1383 415 L 1384 415 L 1385 416 L 1386 416 L 1387 416 L 1388 417 L 1389 417 L 1390 417 L 1391 418 L 1392 418 L 1393 418 L 1394 419 L 1395 419 L 1396 419 L 1397 420 L 1398 420 L 1399 420 L 1400 421 L 1401 421 L 1402 421 L 1403 422 L 1404 422 L 1405 422 L 1406 423 L 1407 423 L 1408 423 L 1409 424 L 1410 424 L 1411 424 L 1412 425 L 1413 425 L 1414 425 L 1415 426 L 1416 426 L 1417 426 L 1418 427 L 1419 427 L 1420 427 L 1421 428 L 1422 428 L 1423 428 L 1424 429 L 1425 429 L 1426 430 L 1427 430 L 1428 430 L 1429 431 L 1430 431 L 1431 431 L 1432 432 L 1433 432 L 1434 432 L 1435 433 L 1436 433 L 1437 433 L 1438 434 L 1439 434 L 1440 434 L 1441 435 L 1442 435 L 1443 435 L 1444 436 L 1445 436 L 1446 436 L 1447 437 L 1448 437 L 1449 437 L 1450 438 L 1451 438 L 1452 438 L 1453 439 L 1454 439 L 1455 439 L 1456 440 L 1457 440 L 1458 440 L 1459 441 L 1460 441 L 1461 441 L 1462 442 L 1463 442 L 1464 442 L 1465 443 L 1466 443 L 1467 443 L 1468 444 L 1469 444 L 1470 444 L 1471 445 L 1472 445 L 1473 445 L 1474 446 L 1475 446 L 1476 446 L 1477 447 L 1478 447 L 1479 447 L 1480 448 L 1481 448 L 1482 448 L 1483 449 L 1484 449 L 1485 449 L 1486 450 L 1487 450 L 1488 450 L 1489 451 L 1490 451 L 1491 451 L 1492 452 L 1493 452 L 1494 452 L 1495 453 L 1496 453 L 1497 453 L 1498 454 L 1499 454 L 1500 454 L 1501 455 L 1502 455 L 1503 455 L 1504 456 L 1505 456 L 1506 456 L 1507 457 L 1508 457 L 1509 457 L 1510 458 L 1511 458 L 1512 458 L 1513 459 L 1514 459 L 1515 459 L 1516 460 L 1517 460 L 1518 460 L 1519 461 L 1520 461 L 1521 461 L 1522 462 L 1523 462 L 1524 462 L 1525 463 L 1526 463 L 1527 463 L 1528 464 L 1529 464 L 1530 464 L 1531 465 L 1532 465 L 1533 465 L 1534 466 L 1535 466 L 1536 466 L 1537 467 L 1538 467 L 1539 467 L 1540 468 L 1541 468 L 1542 468 L 1543 469 L 1544 469 L 1545 469 L 1546 470 M 1547 433 L 1548 433 L 1549 433 L 1550 434 L 1551 434 L 1552 434 L 1553 434 L 1554 435 L 1555 435 L 1556 435 L 1557 436 L 1558 436 L 1559 436 L 1560 437 L 1561 437 L 1562 437 L 1563 438 L 1564 438 L 1565 438 L 1566 439 L 1567 439 L 1568 439 L 1569 440 L 1570 440 L 1571 440 L 1572 441 L 1573 441 L 1574 441 L 1575 442 L 1576 442 L 1577 442 L 1578 443 L 1579 443 L 1580 443 L 1581 444 L 1582 444 L 1583 444 L 1584 445 L 1585 445 L 1586 445 L 1587 446 L 1588 446 L 1589 446 L 1590 447 L 1591 447 L 1592 447 L 1593 448 L 1594 448 L 1595 448 L 1596 449 L 1597 449 L 1598 449 L 1599 450 L 1600 450 L 1601 450 L 1602 451 L 1603 451 L 1604 451 L 1605 452 L 1606 452 L 1607 452 L 1608 453 L 1609 453 L 1610 453 L 1611 454 L 1612 454 L 1613 454 L 1614 455 L 1615 455 L 1616 455 L 1617 456 L 1618 456 L 1619 456 L 1620 457 L 1621 457 L 1622 457 L 1623 458 L 1624 458 L 1625 458 L 1626 459 L 1627 459 L 1628 459 L 1629 460 L 1630 460 L 1631 460 L 1632 461 L 1633 461 L 1634 461 L 1635 462 L 1636 462 L 1637 462 L 1638 463 L 1639 463 L 1640 463 L 1641 464 L 1642 464 L 1643 464 L 1644 465 L 1645 465 L 1646 465 L 1647 466 L 1648 466 L 1649 466 L 1650 467 L 1651 467 L 1652 467 L 1653 468 L 1654 468 L 1655 468 L 1656 469 L 1657 469 L 1658 469 L 1659 470 L 1660 470 L 1661 470 L 1662 471 L 1663 471 L 1664 471 L 1665 472 L 1666 472 L 1667 472 L 1668 473 L 1669 473 L 1670 473 L 1671 474 L 1672 474 L 1673 474 L 1674 475 L 1675 475 L 1676 475 L 1677 476 L 1678 476 L 1679 476 L 1680 477 L 1681 477 L 1682 477 L 1683 478 L 1684 478 L 1685 478 L 1686 479 L 1687 479 L 1688 479 L 1689 480 L 1690 480 L 1691 480 L 1692 481 L 1693 481 L 1694 481 L 1695 482 L 1696 482 L 1697 482 L 1698 483 L 1699 483 L 1700 483 L 1701 484 L 1702 484 L 1703 484 L 1704 485 L 1705 485 L 1706 485 L 1707 486 L 1708 486 L 1709 486 L 1710 487 L 1711 487 L 1712 487 L 1713 488 L 1714 488 L 1715 488 L 1716 489 L 1717 489 L 1718 489 L 1719 490 L 1720 490 L 1721 490 L 1722 491 L 1723 491 L 1724 491 L 1725 492 L 1726 492 L 1727 492 L 1728 493 L 1729 493 L 1730 493 L 1731 494 L 1732 494 L 1733 494 L 1734 495 L 1735 495 L 1736 495 L 1737 496 L 1738 496 L 1739 496 L 1740 497 L 1741 497 L 1742 497 L 1743 498 L 1744 498 L 1745 498 L 1746 499 L 1747 499 L 1748 499 L 1749 500 L 1750 500 L 1751 500 L 1752 501 L 1753 501 L 1754 501 L 1755 502 L 1756 502 L 1757 502 L 1758 503 L 1759 503 L 1760 503 L 1761 504 L 1762 504 L 1763 504 L 1764 505 L 1765 505 L 1766 505 L 1767 506 L 1768 506 L 1769 506 L 1770 507 L 1771 507 L 1772 507 L 1773 508 L 1774 508 L 1775 508 L 1776 509 L 1777 509 L 1778 509 L 1779 510 L 1780 510 L 1781 510 L 1782 511 L 1783 511 L 1784 511 L 1785 512 L 1786 512 L 1787 512 L 1788 513 L 1789 513 L 1790 513 L 1791 514 L 1792 514 L 1793 514 L 1794 615" 
        stroke="red" fill="none" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
</body>
</html>

add this circuit