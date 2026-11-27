import type { SVGProps } from 'react';

type IllustrationProps = SVGProps<SVGSVGElement>;

/**
 * Signature chunky organic-retro "GRAZA" brand wordmark with soft Mediterranean curves
 * and flared terminals, matching both the navbar logo and full-width showcase lockup.
 */
export function GrazaWordmarkSvg({ className = 'w-full h-auto', ...props }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 436 108"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="GRAZA"
      className={className}
      {...props}
    >
      {/* G — plump rounded bowl, curled top teardrop terminal, crisp inward spur */}
      <path
        d="M52 10C22 10 6 31 6 57C6 84 22 100 48 100C61 100 71 95 77 88L79 97C80 99 82 100 84 100H90C93 100 94 98 93 95C90 90 89 83 89 72V57C89 52 86 49 81 49H56C51 49 48 52 48 56C48 60 51 63 56 63H67V71C67 80 60 85 50 85C34 85 26 73 26 56C26 38 35 24 51 24C61 24 68 29 71 37C73 41 77 42 82 40C87 38 89 34 87 28C81 16 69 10 52 10Z"
        fill="currentColor"
      />

      {/* R — flared serif stem, plump upper bowl, signature sweeping curved leg */}
      <path
        d="M106 12C102 12 100 15 100 18C100 22 103 24 107 26C109 27 110 30 110 35V79C110 84 109 87 106 89C102 91 100 93 100 96C100 99 103 100 108 100H134C138 100 140 98 140 95C140 92 138 90 135 89C132 87 131 84 131 79V64H139C145 64 149 67 153 76L159 88C164 97 171 101 180 100C186 99 190 95 189 91C188 87 185 86 181 86C177 86 174 83 171 76L164 62C175 57 181 47 181 36C181 20 168 12 146 12H106ZM131 26H145C155 26 161 31 161 39C161 47 155 51 144 51H131V26Z"
        fill="currentColor"
      />

      {/* A — organic tapered legs with soft flared feet & low warm crossbar */}
      <path
        d="M225 11C219 11 215 14 213 20L192 80C190 86 188 88 185 90C182 91 181 94 182 97C183 99 185 100 190 100H210C214 100 216 98 216 95C216 92 214 90 212 89C209 88 209 85 210 80L213 72H239L242 81C243 85 243 88 240 89C238 90 236 92 236 95C236 98 239 100 243 100H268C272 100 274 98 274 95C274 92 272 90 269 89C266 87 264 84 261 77L239 20C236 14 232 11 225 11ZM217 58L226 32L235 58H217Z"
        fill="currentColor"
      />

      {/* Z — wavy Mediterranean top & bottom strokes with bold flowing diagonal */}
      <path
        d="M286 12C281 12 278 15 278 21L277 32C277 36 280 39 284 39C288 39 290 36 292 32C295 27 300 26 309 26H326L282 81C278 86 277 90 278 95C279 98 282 100 287 100H343C348 100 352 97 353 91L355 78C356 74 353 71 349 71C345 71 343 74 340 78C337 83 331 85 321 85H305L349 29C353 24 354 20 353 16C352 13 349 12 344 12H286Z"
        fill="currentColor"
      />

      {/* A — matching second organic A */}
      <path
        d="M388 11C382 11 378 14 376 20L356 80C354 86 352 88 349 90C346 91 345 94 346 97C347 99 349 100 354 100H374C378 100 380 98 380 95C380 92 378 90 376 89C373 88 373 85 374 80L377 72H403L406 81C407 85 407 88 404 89C402 90 400 92 400 95C400 98 403 100 407 100H429C433 100 435 98 435 95C435 92 433 90 430 89C427 87 425 84 422 77L402 20C399 14 395 11 388 11ZM381 58L390 32L399 58H381Z"
        fill="currentColor"
      />
    </svg>
  );
}

/**
 * Hand-drawn olive on a leafy twig tapped with a little brass-style faucet/spigot
 * dripping fresh olive oil with playful "*DRIP*" notes.
 */
export function OliveTapIllustration({ className = 'w-40 h-auto', ...props }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 220 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Hand-drawn olive with a dripping tap"
      className={className}
      {...props}
    >
      {/* Branch */}
      <path
        d="M28 52C58 44 86 48 118 64"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* Leaves */}
      <path
        d="M60 47C45 24 68 12 86 27C94 34 86 46 60 47Z"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M96 54C104 28 134 24 140 44C144 56 122 60 96 54Z"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path d="M74 28L66 44" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M126 39L105 51" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />

      {/* Stem holding olive */}
      <path d="M84 54L82 72" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />

      {/* Plump olive body */}
      <ellipse
        cx="80"
        cy="118"
        rx="38"
        ry="49"
        transform="rotate(-10 80 118)"
        stroke="currentColor"
        strokeWidth="2.6"
      />
      {/* Highlight curve on olive */}
      <path
        d="M58 96C53 110 54 128 62 140"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      {/* Little tap / spigot tapped into the right side of the olive */}
      <path
        d="M116 112H150C158 112 162 117 162 125V136H150V125H116"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Tap valve stem & T-handle */}
      <path d="M138 112V97" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M126 97H150" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="126" cy="97" r="2.5" fill="currentColor" />
      <circle cx="150" cy="97" r="2.5" fill="currentColor" />

      {/* Dripping oil drops */}
      <path
        d="M156 144C156 144 148 156 148 162C148 166.5 151.6 170 156 170C160.4 170 164 166.5 164 162C164 156 156 144 156 144Z"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M156 180C156 180 151 188 151 192C151 194.8 153.2 197 156 197C158.8 197 161 194.8 161 192C161 188 156 180 156 180Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* Hand-lettered *DRIP* annotations */}
      <text
        x="170"
        y="165"
        fill="currentColor"
        fontSize="12"
        fontFamily="var(--font-typewriter-mono, monospace)"
        letterSpacing="0.06em"
      >
        *DRIP*
      </text>
      <text
        x="105"
        y="198"
        fill="currentColor"
        fontSize="11"
        fontFamily="var(--font-typewriter-mono, monospace)"
        letterSpacing="0.06em"
      >
        *DRIP*
      </text>
    </svg>
  );
}

/**
 * Organic olive oil teardrop shape for the scroll-linked center drop.
 */
export function OliveDropSvg({ className = 'w-10 h-auto', ...props }: IllustrationProps) {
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
        d="M32 4C32 4 6 41 6 58C6 72.36 17.64 84 32 84C46.36 84 58 72.36 58 58C58 41 32 4 32 4Z"
        fill="#d1e030"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M21 53C19.5 60 22 68 28 72"
        stroke="currentColor"
        strokeWidth="2.2"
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
