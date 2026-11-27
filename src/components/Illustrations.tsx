import type { SVGProps } from 'react';

type IllustrationProps = SVGProps<SVGSVGElement>;

/**
 * Signature chunky organic-retro "SOLIA" brand wordmark with soft Mediterranean curves
 * and flared terminals, matching both the navbar logo and full-width showcase lockup.
 */
export function SoliaWordmarkSvg({ className = 'w-full h-auto', ...props }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 436 108"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="SOLIA"
      className={className}
      {...props}
    >
      {/* S — plump Mediterranean curve with curled teardrop top & bottom terminals */}
      <path
        d="M79 24C75 14 63 10 47 10C25 10 11 21 11 37C11 53 23 59 42 63L52 65C62 67 66 70 66 75C66 82 58 86 46 86C34 86 27 81 24 73C22 69 18 68 13 70C8 72 6 76 8 82C13 94 27 100 47 100C71 100 86 88 86 71C86 55 74 48 54 44L44 42C34 40 30 37 30 33C30 27 37 24 47 24C57 24 63 27 66 33C68 37 72 38 77 36C82 34 83 30 79 24Z"
        fill="currentColor"
      />

      {/* O — warm plump oval bowl echoing the olive silhouette */}
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M141 10C113 10 97 30 97 55C97 80 113 100 141 100C169 100 185 80 185 55C185 30 169 10 141 10ZM141 24C125 24 117 37 117 55C117 73 125 86 141 86C157 86 165 73 165 55C165 37 157 24 141 24Z"
        fill="currentColor"
      />

      {/* L — flared serif vertical stem with sweeping upturned foot */}
      <path
        d="M206 12C201 12 199 15 199 18C199 22 202 24 206 26C209 27 210 30 210 35V79C210 84 209 87 206 89C202 91 199 93 199 96C199 99 202 100 207 100H264C269 100 273 97 274 91L276 76C277 71 274 68 269 68C265 68 262 71 260 76C257 83 251 85 241 85H231V35C231 30 232 27 235 26C239 24 242 22 242 18C242 15 239 12 234 12H206Z"
        fill="currentColor"
      />

      {/* I — sturdy flared serif column */}
      <path
        d="M294 12C289 12 286 15 286 18C286 22 289 24 294 26C297 27 298 30 298 35V77C298 82 297 85 294 87C289 89 286 92 286 96C286 99 289 100 294 100H324C329 100 332 99 332 96C332 92 329 89 324 87C321 85 320 82 320 77V35C320 30 321 27 324 26C329 24 332 22 332 18C332 15 329 12 324 12H294Z"
        fill="currentColor"
      />

      {/* A — organic tapered legs with soft flared feet & low warm crossbar */}
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M388 11C382 11 378 14 376 20L356 80C354 86 352 88 349 90C346 91 345 94 346 97C347 99 349 100 354 100H374C378 100 380 98 380 95C380 92 378 90 376 89C373 88 373 85 374 80L377 72H403L406 81C407 85 407 88 404 89C402 90 400 92 400 95C400 98 403 100 407 100H429C433 100 435 98 435 95C435 92 433 90 430 89C427 87 425 84 422 77L402 20C399 14 395 11 388 11ZM381 58L390 32L399 58H381Z"
        fill="currentColor"
      />
    </svg>
  );
}

/**
 * Legacy export kept for backwards compatibility; renders the SOLIA brand wordmark.
 */
export function GrazaWordmarkSvg(props: IllustrationProps) {
  return <SoliaWordmarkSvg {...props} />;
}

/**
 * Hand-drawn bold olive-ink silhouette of an olive on a two-leaf stem tapped with
 * a cream-filled faucet spigot and playful typewriter "*DRIP*" annotations.
 */
export function OliveTapIllustration({ className = 'w-52 h-auto', ...props }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 280 215"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Hand-drawn olive with a dripping tap"
      className={className}
      {...props}
    >
      {/* Left broad filled leaf */}
      <path
        d="M106 54C78 52 50 70 42 103C40 112 42 119 46 124C70 116 93 95 107 64L106 54Z"
        fill="currentColor"
      />
      {/* Right broad filled leaf */}
      <path
        d="M108 50C127 38 159 42 174 62C178 68 178 74 176 78C153 79 130 74 114 60L108 50Z"
        fill="currentColor"
      />

      {/* Plump solid filled olive body */}
      <path
        d="M118 82C89 83 78 114 82 145C86 175 102 188 122 186C145 184 162 161 160 129C158 99 142 81 118 82Z"
        fill="currentColor"
      />

      {/* Curved cream stem with bold Olive Ink outlines arching into top of olive */}
      <path
        d="M90 42C105 52 116 68 119 88"
        stroke="currentColor"
        strokeWidth="11"
        strokeLinecap="round"
      />
      <path
        d="M90 42C105 52 116 68 119 88"
        stroke="#fff4ec"
        strokeWidth="4.6"
        strokeLinecap="round"
      />

      {/* Bold cream specular highlight arc along left cheek of the olive */}
      <path
        d="M101 103C90 122 89 146 99 166C102 171 106 174 110 176"
        stroke="#fff4ec"
        strokeWidth="5"
        strokeLinecap="round"
      />

      {/* Little tap / spigot jutting right out of the olive body */}
      {/* Valve stem & lever handle */}
      <path d="M168 130V119" stroke="currentColor" strokeWidth="5.2" strokeLinecap="round" />
      <path
        d="M164 115C173 113 187 111 195 113C199 114 199 119 194 120C186 122 174 122 164 120C161 119 161 116 164 115Z"
        fill="#fff4ec"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinejoin="round"
      />

      {/* Cream faucet body emerging organically from inside the olive */}
      <path
        d="M124 139C137 135 153 132 169 130C177 129 182 134 182 144V154C177 157 170 157 165 154V146C165 143 162 142 157 143C146 145 135 147 125 147C121 146 120 141 124 139Z"
        fill="#fff4ec"
      />
      {/* Crisp Olive Ink outline on the exterior section of the faucet */}
      <path
        d="M153 132L169 130C177 129 182 134 182 144V154C177 157 170 157 165 154V146C165 143 162 142 157 143L153 144"
        stroke="currentColor"
        strokeWidth="4.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Playful typewriter *DRIP* annotations */}
      <text
        x="172"
        y="96"
        fill="currentColor"
        fillOpacity="0.45"
        fontSize="14"
        fontFamily="var(--font-typewriter-mono, monospace)"
        letterSpacing="0.08em"
        transform="rotate(-4 172 96)"
      >
        *DRIP*
      </text>
      <text
        x="204"
        y="134"
        fill="currentColor"
        fillOpacity="0.72"
        fontSize="14"
        fontFamily="var(--font-typewriter-mono, monospace)"
        letterSpacing="0.08em"
        transform="rotate(11 204 134)"
      >
        *DRIP*
      </text>
    </svg>
  );
}

/**
 * Bold Olive Ink organic oil teardrop matching the scroll-linked center drop in the demo.
 */
export function OliveDropSvg({ className = 'w-7 h-auto', ...props }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 64 88"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Olive oil drop"
      className={className}
      {...props}
    >
      <path
        d="M32 6C32 6 10 39 10 56C10 70.5 19.8 82 32 82C44.2 82 54 70.5 54 56C54 39 32 6 32 6Z"
        fill="currentColor"
      />
      <path
        d="M22 47C19 55 20.5 64 26.5 70"
        stroke="#fff4ec"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Playful hand-drawn harvester in a wide sunhat carrying a woven basket full of olives.
 */
export function HarvesterIllustration({ className = 'w-44 h-auto', ...props }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 220 230"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Hand-drawn olive harvester carrying a basket of olives"
      className={className}
      {...props}
    >
      {/* Wide sunhat brim */}
      <path
        d="M42 60C68 50 132 48 164 58C144 68 72 69 42 60Z"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Sunhat crown */}
      <path
        d="M74 53C77 32 90 22 104 22C118 22 130 32 134 52"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {/* Hat ribbon */}
      <path d="M75 46C95 43 114 43 132 46" stroke="currentColor" strokeWidth="1.8" />

      {/* Smiling head */}
      <path
        d="M84 64C84 82 93 93 105 93C117 93 126 82 126 64"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle cx="97" cy="74" r="2" fill="currentColor" />
      <circle cx="113" cy="74" r="2" fill="currentColor" />
      <path
        d="M99 82C103 86 108 86 112 82"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Torso / tunic */}
      <path
        d="M94 94L78 158H134L118 94"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Arms holding basket */}
      <path
        d="M86 108C70 120 72 136 92 138"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M124 108C144 116 154 126 146 138"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />

      {/* Basket overflowing with olives */}
      <path
        d="M96 134H178L168 176C166 182 160 186 152 186H122C114 186 108 182 106 176L96 134Z"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Woven basket criss-cross */}
      <path d="M104 150H170" stroke="currentColor" strokeWidth="1.6" />
      <path d="M108 166H166" stroke="currentColor" strokeWidth="1.6" />
      <path d="M124 134L128 186" stroke="currentColor" strokeWidth="1.6" />
      <path d="M150 134L146 186" stroke="currentColor" strokeWidth="1.6" />

      {/* Pile of olives in basket */}
      <ellipse cx="116" cy="127" rx="9" ry="7" stroke="currentColor" strokeWidth="2.1" />
      <ellipse cx="136" cy="124" rx="10" ry="8" stroke="currentColor" strokeWidth="2.1" />
      <ellipse cx="157" cy="127" rx="9" ry="7" stroke="currentColor" strokeWidth="2.1" />
      <ellipse cx="127" cy="117" rx="8" ry="6" stroke="currentColor" strokeWidth="2.1" />
      <ellipse cx="147" cy="117" rx="8" ry="6" stroke="currentColor" strokeWidth="2.1" />

      {/* Walking legs */}
      <path d="M94 158L82 212" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M118 158L130 212" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
      {/* Little boots */}
      <path d="M74 212H88" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <path d="M126 212H140" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Two smiling cartoon olives hanging together on a leafy branch.
 */
export function HappyOlivesIllustration({ className = 'w-40 h-auto', ...props }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 220 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Two smiling cartoon olives on a leafy branch"
      className={className}
      {...props}
    >
      {/* Branch */}
      <path
        d="M20 48C68 32 140 30 198 54"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      {/* Leaves */}
      <path
        d="M54 38C46 14 74 8 86 24C92 32 76 42 54 38Z"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M118 35C124 10 156 12 156 32C156 44 136 44 118 35Z"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M168 44C184 26 206 36 198 52C192 62 176 54 168 44Z"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />

      {/* Stems */}
      <path d="M76 38L72 64" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M142 38L146 66" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />

      {/* Left smiling olive */}
      <ellipse
        cx="72"
        cy="112"
        rx="34"
        ry="45"
        transform="rotate(-8 72 112)"
        stroke="currentColor"
        strokeWidth="2.6"
      />
      <circle cx="62" cy="102" r="2.6" fill="currentColor" />
      <circle cx="80" cy="100" r="2.6" fill="currentColor" />
      <path
        d="M61 115C66 125 78 125 83 114"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />

      {/* Right smiling olive */}
      <ellipse
        cx="148"
        cy="114"
        rx="32"
        ry="43"
        transform="rotate(9 148 114)"
        stroke="currentColor"
        strokeWidth="2.6"
      />
      <circle cx="139" cy="104" r="2.6" fill="currentColor" />
      <circle cx="157" cy="106" r="2.6" fill="currentColor" />
      <path
        d="M138 118C144 127 154 127 159 119"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />

      {/* Little sparkle dashes */}
      <path d="M28 96L34 99" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M188 94L195 90" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Arched "FUN FACT" lettering above a cheerful character lounging on a giant olive on a branch.
 */
export function FunFactLoungerIllustration({
  className = 'w-64 h-auto',
  ...props
}: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 280 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Fun Fact illustration of a character lounging on a giant olive"
      className={className}
      {...props}
    >
      <defs>
        <path id="fun-fact-arc" d="M 46 82 A 104 82 0 0 1 234 82" />
      </defs>

      {/* Arched FUN FACT lettering */}
      <text
        fill="currentColor"
        fontSize="22"
        fontWeight="700"
        letterSpacing="0.18em"
        fontFamily="var(--font-apercu, sans-serif)"
      >
        <textPath href="#fun-fact-arc" startOffset="50%" textAnchor="middle">
          * FUN FACT *
        </textPath>
      </text>

      {/* Branch spanning underneath */}
      <path
        d="M22 174C82 184 196 184 258 164"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      {/* Branch leaves */}
      <path
        d="M52 176C32 162 24 186 44 194C56 198 62 186 52 176Z"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      <path
        d="M222 170C236 152 260 164 248 180C240 190 224 182 222 170Z"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />

      {/* Giant horizontal olive */}
      <ellipse
        cx="140"
        cy="154"
        rx="74"
        ry="40"
        stroke="currentColor"
        strokeWidth="2.6"
      />
      {/* Olive shine line */}
      <path
        d="M90 166C108 178 136 182 162 178"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      {/* Little character lounging blissfully on top of the olive */}
      {/* Head resting on hand */}
      <circle cx="104" cy="98" r="13" stroke="currentColor" strokeWidth="2.3" />
      {/* Closed happy eyes */}
      <path d="M98 97C100 95 102 95 103 97" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M107 97C109 95 111 95 112 97" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      {/* Little content smile */}
      <path d="M101 103C104 106 108 106 110 103" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />

      {/* Torso reclined along olive curve */}
      <path
        d="M112 108C124 114 146 116 164 114"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {/* Elbow propping up head */}
      <path
        d="M114 111L94 118L98 107"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Relaxed arm draped over belly */}
      <path
        d="M134 114C138 122 146 124 154 120"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Crossed lounging legs */}
      <path
        d="M164 114L188 106L194 119"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M164 115L192 124"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Thin 1px-1.5px Olive Ink hand-drawn organic oval ring to circle the selected cooking verb.
 */
export function HandDrawnOvalSvg({ className = 'w-full h-full', ...props }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 220 110"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M28 24C64 6 154 4 192 26C218 41 218 73 186 90C148 110 56 108 22 86C-2 70 4 36 44 18"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
