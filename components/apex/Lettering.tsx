// The custom slanted display alphabet from APEX. Parent headings retain their real text.
type Glyph = [width: number, path: string];
const glyphs: Record<string, Glyph> = {

A:[64,"M0 100L15 0H49L64 100H41L39 81H24L22 100ZM26 62H37L32 17Z"],
B:[59,"M0 0H37Q57 0 57 21V33Q57 45 47 49Q59 52 59 66V78Q59 100 37 100H0ZM22 18V40H29Q35 40 35 34V24Q35 18 29 18ZM22 57V82H30Q36 82 36 75V64Q36 57 30 57Z"],
C:[57,"M57 39H35V24Q35 17 29 17Q22 17 22 24V76Q22 83 29 83Q35 83 35 76V59H57V76Q57 101 29 101Q0 101 0 76V24Q0 -1 29 -1Q57 -1 57 24Z"],
D:[58,"M0 0H32Q58 0 58 26V74Q58 100 32 100H0ZM22 18V82H28Q36 82 36 74V26Q36 18 28 18Z"],
E:[49,"M0 0H49V19H22V40H46V58H22V81H49V100H0Z"],
F:[49,"M0 0H49V19H22V41H46V60H22V100H0Z"],
G:[59,"M59 34H36V24Q36 17 29 17Q22 17 22 24V76Q22 83 29 83Q36 83 36 76V60H28V43H59V100H45L42 93Q36 101 23 101Q0 101 0 76V24Q0 -1 29 -1Q59 -1 59 24Z"],
H:[59,"M0 0H22V39H37V0H59V100H37V59H22V100H0Z"],
I:[22,"M0 0H22V100H0Z"],
J:[48,"M0 81H7Q16 81 16 72V0H39V75Q39 100 14 100H0Z"],
K:[62,"M0 0H22V40L38 0H62L41 45L62 100H38L26 64L22 72V100H0Z"],
L:[47,"M0 0H22V81H47V100H0Z"],
M:[80,"M0 0H32L40 54L48 0H80V100H59V35L48 100H31L20 35V100H0Z"],
N:[60,"M0 0H23L40 53V0H60V100H38L20 48V100H0Z"],
O:[59,"M0 25Q0 -1 29.5 -1Q59 -1 59 25V75Q59 101 29.5 101Q0 101 0 75ZM22 25V75Q22 83 29.5 83Q37 83 37 75V25Q37 17 29.5 17Q22 17 22 25Z"],
P:[56,"M0 0H32Q56 0 56 23V42Q56 65 32 65H22V100H0ZM22 18V47H27Q34 47 34 40V25Q34 18 27 18Z"],
Q:[62,"M0 25Q0 -1 29 -1Q59 -1 59 25V75Q59 84 55 90L64 100H42Q37 101 29 101Q0 101 0 75ZM22 25V75Q22 83 29 83Q37 83 37 75V25Q37 17 29 17Q22 17 22 25Z"],
R:[60,"M0 0H33Q58 0 58 23V39Q58 54 47 59L61 100H37L26 64H22V100H0ZM22 18V46H29Q36 46 36 39V25Q36 18 29 18Z"],
S:[56,"M55 32H34V23Q34 16 28 16Q22 16 22 23V26Q22 32 29 37L43 48Q56 58 56 72V77Q56 101 28 101Q0 101 0 78V67H22V77Q22 84 28 84Q34 84 34 77V74Q34 67 28 63L14 52Q0 42 0 28V23Q0 -1 28 -1Q55 -1 55 23Z"],
T:[54,"M0 0H54V19H38V100H16V19H0Z"],
U:[59,"M0 0H22V75Q22 83 29.5 83Q37 83 37 75V0H59V75Q59 101 29.5 101Q0 101 0 75Z"],
V:[63,"M0 0H23L32 75L41 0H63L47 100H16Z"],
W:[86,"M0 0H21L26 65L33 0H53L60 65L65 0H86L75 100H49L43 43L37 100H11Z"],
X:[61,"M0 0H24L31 29L38 0H61L45 49L61 100H38L30 69L23 100H0L16 49Z"],
Y:[62,"M0 0H23L31 40L40 0H62L42 63V100H20V63Z"],
Z:[54,"M0 0H54V17L24 81H54V100H0V83L30 19H0Z"],
" ":[20,""],"'":[15,"M0 0H15L12 29H2Z"],".":[20,"M0 80H20V100H0Z"]
};

/** Keep the original, descriptive text as the accessible heading in both versions. */
export function PageTitle({ title, children }: { title: string; children: string }) {
  return (
    <span className="ax-heading">
      <span className="ax-heading-text">{children}</span>
      <span className="apex-only"><Lettering text={title} /></span>
    </span>
  );
}

export default function Lettering({ text }: { text: string }) {
  const letters = [...text.toUpperCase()].map((letter) => glyphs[letter]);
  const width = letters.reduce((sum, [advance]) => sum + advance + 5, 8);
  return (
    <svg aria-hidden="true" className="apex-type" viewBox={`0 -1 ${width} 102`}
      preserveAspectRatio="none" fill="currentColor" fillRule="evenodd">
      <g transform="matrix(1 0 -.13 1 13 0)">
        {letters.map(([, path], i) => (
          <g key={i} transform={`translate(${letters.slice(0, i).reduce((sum, [w]) => sum + w + 5, 0)} 0)`}>
            {path && <path d={path} style={{ animationDelay: `${i * 24}ms` }} />}
          </g>
        ))}
      </g>
    </svg>
  );
}


