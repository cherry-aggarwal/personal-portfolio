'use client';

/* 5-petal sakura flower */
function Blossom({ cx, cy, size, rot, op, delay }: {
  cx: number; cy: number; size: number; rot: number; op: number; delay: number;
}) {
  const id = `b${cx|0}${cy|0}`;
  return (
    <g transform={`translate(${cx},${cy}) rotate(${rot})`} opacity={op}>
      {[0, 72, 144, 216, 288].map((deg) => (
        <path key={deg}
          d={`M0,0 C${size*0.3},-${size*0.7} ${size*0.7},-${size} 0,-${size*1.2} C-${size*0.7},-${size} -${size*0.3},-${size*0.7} 0,0Z`}
          fill={`url(#${id}-pg)`} transform={`rotate(${deg})`} />
      ))}
      <circle r={size * 0.22} fill="#FFE8EF" opacity="0.9" />
      <circle r={size * 0.1} fill="#F5C6D0" opacity="0.7" />
      <defs>
        <radialGradient id={`${id}-pg`} cx="50%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#FFF0F4" stopOpacity="0.95" />
          <stop offset="50%" stopColor="#FFD1DC" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#F5A0B8" stopOpacity="0.5" />
        </radialGradient>
      </defs>
      <animateTransform attributeName="transform" type="scale" values="1;1.04;1"
        dur={`${6 + delay}s`} repeatCount="indefinite" additive="sum" />
    </g>
  );
}

function Bud({ cx, cy, size, rot }: { cx: number; cy: number; size: number; rot: number }) {
  return (
    <g transform={`translate(${cx},${cy}) rotate(${rot})`}>
      <ellipse rx={size * 0.35} ry={size * 0.6} fill="#F5C6D0" opacity="0.7" />
      <ellipse rx={size * 0.2} ry={size * 0.5} fill="#FFD1DC" opacity="0.5" cx={size * 0.05} />
    </g>
  );
}

export default function CherryBlossomTree() {
  return (
    <svg viewBox="0 0 1440 900" className="hero-branches" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="brk" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2E1E18" /><stop offset="100%" stopColor="#1A110C" />
        </linearGradient>
        <linearGradient id="brk2" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#22160F" /><stop offset="100%" stopColor="#2A1C14" />
        </linearGradient>
        <radialGradient id="glow-tl" cx="15%" cy="10%" r="40%">
          <stop offset="0%" stopColor="#F08DAA" stopOpacity="0.04" /><stop offset="100%" stopColor="#F08DAA" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="glow-br" cx="85%" cy="90%" r="40%">
          <stop offset="0%" stopColor="#F08DAA" stopOpacity="0.035" /><stop offset="100%" stopColor="#F08DAA" stopOpacity="0" />
        </radialGradient>
        <filter id="depth-blur"><feGaussianBlur stdDeviation="2.5" /></filter>
        <filter id="fg-blur"><feGaussianBlur stdDeviation="4" /></filter>
        <style>{`
          @keyframes sway-tl { 0%,100%{transform:rotate(0deg)} 50%{transform:rotate(0.4deg)} }
          @keyframes sway-br { 0%,100%{transform:rotate(0deg)} 50%{transform:rotate(-0.35deg)} }
          @keyframes sway-r  { 0%,100%{transform:rotate(0deg)} 40%{transform:rotate(-0.3deg)} 80%{transform:rotate(0.15deg)} }
          @keyframes sway-lm { 0%,100%{transform:rotate(0deg)} 50%{transform:rotate(0.25deg)} }
          .branch-tl { transform-origin:0px 0px; animation:sway-tl 20s ease-in-out infinite }
          .branch-br { transform-origin:1440px 900px; animation:sway-br 22s ease-in-out infinite }
          .branch-r  { transform-origin:1440px 200px; animation:sway-r 18s ease-in-out infinite }
          .branch-lm { transform-origin:0px 450px; animation:sway-lm 24s ease-in-out infinite }
        `}</style>
      </defs>

      <rect width="1440" height="900" fill="url(#glow-tl)" />
      <rect width="1440" height="900" fill="url(#glow-br)" />

      {/* ══ DEPTH: distant branch (low opacity, slight blur) ══ */}
      <g opacity="0.3" filter="url(#depth-blur)">
        <path d="M1460,420 C1380,410 1310,395 1260,370 C1210,345 1175,318 1150,298"
          stroke="url(#brk2)" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M1260,370 C1245,355 1235,340 1228,322"
          stroke="url(#brk2)" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        <Blossom cx={1260} cy={368} size={6} rot={15} op={0.6} delay={3} />
        <Blossom cx={1228} cy={320} size={5} rot={-30} op={0.5} delay={2} />
        <Blossom cx={1155} cy={298} size={7} rot={40} op={0.55} delay={1} />
        <Bud cx={1200} cy={350} size={3} rot={-10} />
      </g>

      {/* ══ TOP-LEFT BRANCH — organic curves ══ */}
      <g className="branch-tl">
        {/* Main branch with natural curvature */}
        <path d="M-25,-8 C50,18 120,52 195,88 C270,124 340,155 405,178 C470,201 530,218 585,230 C640,242 680,248 710,252"
          stroke="url(#brk)" strokeWidth="7.5" fill="none" strokeLinecap="round" />
        <path d="M-25,-8 C50,18 120,52 195,88 C270,124 340,155 405,178 C470,201 530,218 585,230 C640,242 680,248 710,252"
          stroke="#0D0806" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.25" />

        {/* Fork A — sweeps upward with organic bends */}
        <path d="M160,75 C195,52 235,30 280,18 C325,6 365,-2 410,-5"
          stroke="url(#brk2)" strokeWidth="4.5" fill="none" strokeLinecap="round" />
        <path d="M280,18 C308,0 335,-12 360,-20" stroke="url(#brk2)" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <path d="M335,-8 C360,-18 388,-25 415,-28" stroke="url(#brk2)" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        <path d="M410,-5 C435,-10 458,-18 475,-28" stroke="url(#brk2)" strokeWidth="1.3" fill="none" strokeLinecap="round" />

        {/* Fork B — hangs downward naturally */}
        <path d="M330,155 C365,178 395,195 425,208 C455,221 478,228 498,232"
          stroke="url(#brk2)" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        <path d="M425,208 C445,228 460,248 472,265" stroke="url(#brk2)" strokeWidth="1.8" fill="none" strokeLinecap="round" />

        {/* Fork C — early small upward twig */}
        <path d="M105,45 C130,25 158,8 188,-5 C210,-14 230,-18 250,-20"
          stroke="url(#brk2)" strokeWidth="2.8" fill="none" strokeLinecap="round" />

        {/* Fork D — mid-branch upward */}
        <path d="M490,210 C525,188 555,172 580,165 C605,158 625,155 642,154"
          stroke="url(#brk2)" strokeWidth="2.8" fill="none" strokeLinecap="round" />
        <path d="M580,165 C595,148 612,135 630,128" stroke="url(#brk2)" strokeWidth="1.5" fill="none" strokeLinecap="round" />

        {/* Fork E — drooping end twig */}
        <path d="M565,232 C588,255 605,272 618,288" stroke="url(#brk2)" strokeWidth="1.8" fill="none" strokeLinecap="round" />

        {/* Fine twigs */}
        <path d="M245,58 C268,45 290,38 308,35" stroke="url(#brk2)" strokeWidth="1.3" fill="none" strokeLinecap="round" />
        <path d="M680,250 C698,258 712,268 722,278" stroke="url(#brk2)" strokeWidth="1.2" fill="none" strokeLinecap="round" />

        {/* — Blossoms clustered at tips — */}
        {/* Fork A tip cluster */}
        <Blossom cx={408} cy={-6} size={10} rot={-10} op={0.92} delay={0.8} />
        <Blossom cx={475} cy={-26} size={7} rot={35} op={0.78} delay={1.5} />
        <Blossom cx={360} cy={-18} size={8} rot={55} op={0.82} delay={0.3} />
        <Bud cx={440} cy={-12} size={5} rot={-20} />
        {/* Fork A mid */}
        <Blossom cx={282} cy={16} size={11} rot={22} op={0.9} delay={0.5} />
        <Bud cx={310} cy={5} size={4} rot={40} />

        {/* Fork C tip */}
        <Blossom cx={248} cy={-18} size={8} rot={-30} op={0.85} delay={1.2} />
        <Blossom cx={190} cy={-3} size={6} rot={15} op={0.75} delay={2} />

        {/* Main branch sparse mid-section — mostly bare */}
        <Blossom cx={145} cy={62} size={7} rot={-25} op={0.72} delay={2.5} />
        <Bud cx={240} cy={95} size={4} rot={15} />

        {/* Fork B cluster */}
        <Blossom cx={495} cy={230} size={9} rot={-8} op={0.88} delay={0.7} />
        <Blossom cx={470} cy={262} size={7} rot={42} op={0.78} delay={1.8} />
        <Bud cx={455} cy={218} size={5} rot={-35} />

        {/* Fork D tip cluster */}
        <Blossom cx={640} cy={152} size={10} rot={12} op={0.9} delay={1.3} />
        <Blossom cx={628} cy={126} size={7} rot={-40} op={0.8} delay={0.4} />
        <Bud cx={600} cy={162} size={4} rot={20} />

        {/* End tips */}
        <Blossom cx={710} cy={250} size={8} rot={-5} op={0.85} delay={0.9} />
        <Blossom cx={720} cy={275} size={6} rot={30} op={0.7} delay={2.2} />
        <Blossom cx={616} cy={285} size={6} rot={-18} op={0.72} delay={1.6} />
        <Bud cx={690} cy={258} size={4} rot={-12} />
      </g>

      {/* ══ BOTTOM-RIGHT BRANCH — organic curves ══ */}
      <g className="branch-br">
        <path d="M1465,915 C1395,878 1320,838 1255,800 C1190,762 1120,728 1060,702 C1000,676 945,660 900,650 C855,640 818,635 788,632"
          stroke="url(#brk)" strokeWidth="7" fill="none" strokeLinecap="round" />
        <path d="M1465,915 C1395,878 1320,838 1255,800 C1190,762 1120,728 1060,702 C1000,676 945,660 900,650 C855,640 818,635 788,632"
          stroke="#0D0806" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.25" />

        {/* Fork F — sweeps downward */}
        <path d="M1255,800 C1220,828 1185,852 1148,870 C1110,888 1078,898 1050,902"
          stroke="url(#brk2)" strokeWidth="3.8" fill="none" strokeLinecap="round" />
        <path d="M1148,870 C1125,892 1105,908 1088,920" stroke="url(#brk2)" strokeWidth="2" fill="none" strokeLinecap="round" />

        {/* Fork G — upward sweep */}
        <path d="M1060,702 C1025,678 988,660 955,648 C922,636 895,630 872,628"
          stroke="url(#brk2)" strokeWidth="3.2" fill="none" strokeLinecap="round" />
        <path d="M955,648 C938,632 922,618 910,608" stroke="url(#brk2)" strokeWidth="1.8" fill="none" strokeLinecap="round" />

        {/* Fork H */}
        <path d="M1190,762 C1215,788 1235,808 1248,825" stroke="url(#brk2)" strokeWidth="2.2" fill="none" strokeLinecap="round" />

        {/* Fork I — along end */}
        <path d="M900,650 C868,638 840,628 818,622 C796,616 778,614 762,614"
          stroke="url(#brk2)" strokeWidth="2.8" fill="none" strokeLinecap="round" />
        <path d="M818,622 C805,608 795,596 788,586" stroke="url(#brk2)" strokeWidth="1.5" fill="none" strokeLinecap="round" />

        {/* Fine twigs */}
        <path d="M1052,900 C1025,912 1002,920 982,924" stroke="url(#brk2)" strokeWidth="1.3" fill="none" strokeLinecap="round" />
        <path d="M845,635 C828,628 815,622 805,618" stroke="url(#brk2)" strokeWidth="1.2" fill="none" strokeLinecap="round" />

        {/* — Blossoms — */}
        {/* Fork F tip cluster */}
        <Blossom cx={1052} cy={900} size={10} rot={-15} op={0.9} delay={0.6} />
        <Blossom cx={1090} cy={918} size={7} rot={38} op={0.8} delay={1.8} />
        <Blossom cx={985} cy={922} size={8} rot={-5} op={0.82} delay={0.3} />
        <Bud cx={1120} cy={890} size={5} rot={-28} />

        {/* Fork G cluster */}
        <Blossom cx={875} cy={626} size={9} rot={22} op={0.88} delay={0.9} />
        <Blossom cx={912} cy={606} size={7} rot={-35} op={0.78} delay={2.1} />
        <Bud cx={940} cy={640} size={4} rot={12} />

        {/* Fork I tip */}
        <Blossom cx={764} cy={612} size={9} rot={10} op={0.88} delay={1.2} />
        <Blossom cx={790} cy={584} size={7} rot={-42} op={0.78} delay={0.5} />
        <Bud cx={780} cy={620} size={4} rot={35} />

        {/* Main branch sparse */}
        <Blossom cx={1190} cy={860} size={8} rot={48} op={0.82} delay={1} />
        <Bud cx={1000} cy={680} size={4} rot={-18} />

        {/* End */}
        <Blossom cx={790} cy={630} size={7} rot={-22} op={0.8} delay={0.4} />
        <Blossom cx={1248} cy={823} size={6} rot={15} op={0.72} delay={2.5} />
        <Blossom cx={1350} cy={858} size={7} rot={-8} op={0.75} delay={1.4} />
      </g>

      {/* ══ RIGHT-EDGE BRANCH ══ */}
      <g className="branch-r">
        <path d="M1465,175 C1410,192 1355,218 1310,245 C1265,272 1232,298 1210,322 C1192,342 1182,358 1178,370"
          stroke="url(#brk)" strokeWidth="4.5" fill="none" strokeLinecap="round" />
        <path d="M1465,175 C1410,192 1355,218 1310,245 C1265,272 1232,298 1210,322 C1192,342 1182,358 1178,370"
          stroke="#0D0806" strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.2" />

        <path d="M1355,218 C1378,202 1398,192 1415,186" stroke="url(#brk2)" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        <path d="M1310,245 C1328,230 1348,220 1365,215" stroke="url(#brk2)" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        <path d="M1232,298 C1252,282 1272,272 1290,268" stroke="url(#brk2)" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        <path d="M1192,342 C1205,362 1215,378 1222,392" stroke="url(#brk2)" strokeWidth="1.3" fill="none" strokeLinecap="round" />

        {/* Tip cluster */}
        <Blossom cx={1180} cy={368} size={9} rot={28} op={0.88} delay={0.5} />
        <Blossom cx={1220} cy={390} size={6} rot={-32} op={0.72} delay={2.2} />
        <Blossom cx={1290} cy={266} size={8} rot={-12} op={0.85} delay={1} />
        <Blossom cx={1365} cy={213} size={9} rot={42} op={0.88} delay={0.2} />
        <Blossom cx={1413} cy={185} size={7} rot={-18} op={0.82} delay={1.6} />
        <Bud cx={1338} cy={238} size={5} rot={15} />
        <Bud cx={1255} cy={285} size={4} rot={-25} />
      </g>

      {/* ══ UPPER-RIGHT SMALL ACCENT (new) ══ */}
      <g className="branch-r">
        <path d="M1465,42 C1420,55 1385,72 1358,92 C1332,112 1315,130 1305,148"
          stroke="url(#brk2)" strokeWidth="3.2" fill="none" strokeLinecap="round" />
        <path d="M1385,72 C1405,58 1420,50 1432,46" stroke="url(#brk2)" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        <path d="M1332,112 C1348,100 1362,92 1375,88" stroke="url(#brk2)" strokeWidth="1.3" fill="none" strokeLinecap="round" />

        <Blossom cx={1308} cy={145} size={9} rot={32} op={0.88} delay={0.4} />
        <Blossom cx={1375} cy={86} size={7} rot={-22} op={0.82} delay={1.1} />
        <Blossom cx={1430} cy={48} size={6} rot={10} op={0.72} delay={2.3} />
        <Bud cx={1350} cy={105} size={4} rot={-15} />
      </g>

      {/* ══ LEFT-MIDDLE ACCENT (new — very delicate) ══ */}
      <g className="branch-lm">
        <path d="M-15,465 C30,458 75,445 118,428 C162,410 198,392 228,375 C258,358 280,345 295,338"
          stroke="url(#brk2)" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M118,428 C105,445 95,458 90,468" stroke="url(#brk2)" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        <path d="M228,375 C248,362 265,352 278,348" stroke="url(#brk2)" strokeWidth="1.3" fill="none" strokeLinecap="round" />
        <path d="M198,392 C210,408 218,420 222,430" stroke="url(#brk2)" strokeWidth="1.2" fill="none" strokeLinecap="round" />

        {/* Tip cluster */}
        <Blossom cx={293} cy={336} size={8} rot={-15} op={0.85} delay={0.9} />
        <Blossom cx={276} cy={346} size={6} rot={38} op={0.75} delay={1.7} />
        <Blossom cx={222} cy={428} size={7} rot={-28} op={0.78} delay={0.3} />
        <Bud cx={248} cy={360} size={4} rot={22} />
        {/* Sparse mid */}
        <Blossom cx={120} cy={425} size={7} rot={45} op={0.72} delay={2} />
        <Blossom cx={92} cy={465} size={5} rot={-10} op={0.65} delay={1.3} />
        <Bud cx={160} cy={415} size={3} rot={-35} />
      </g>

      {/* ══ BOTTOM-LEFT SMALL ACCENT ══ */}
      <g className="branch-tl">
        <path d="M-12,855 C35,840 80,820 120,798 C160,776 192,758 215,745"
          stroke="url(#brk2)" strokeWidth="3.2" fill="none" strokeLinecap="round" />
        <path d="M80,820 C68,838 60,852 55,862" stroke="url(#brk2)" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        <path d="M160,776 C175,762 188,752 198,748" stroke="url(#brk2)" strokeWidth="1.2" fill="none" strokeLinecap="round" />

        <Blossom cx={213} cy={743} size={8} rot={-18} op={0.85} delay={0.3} />
        <Blossom cx={198} cy={746} size={6} rot={42} op={0.72} delay={1.7} />
        <Blossom cx={122} cy={795} size={7} rot={-30} op={0.8} delay={0.9} />
        <Blossom cx={58} cy={860} size={5} rot={15} op={0.68} delay={2.4} />
        <Bud cx={170} cy={770} size={4} rot={-8} />
      </g>

      {/* ══ DEPTH: foreground branch (blurred, low opacity) ══ */}
      <g opacity="0.2" filter="url(#fg-blur)">
        <path d="M-30,720 C30,710 90,695 140,678 C190,660 230,642 260,628"
          stroke="url(#brk)" strokeWidth="5" fill="none" strokeLinecap="round" />
        <path d="M140,678 C158,665 175,655 188,648" stroke="url(#brk2)" strokeWidth="2" fill="none" strokeLinecap="round" />
        <Blossom cx={258} cy={626} size={9} rot={20} op={0.7} delay={1} />
        <Blossom cx={186} cy={646} size={7} rot={-25} op={0.6} delay={2} />
        <Bud cx={218} cy={638} size={4} rot={12} />
      </g>
    </svg>
  );
}
