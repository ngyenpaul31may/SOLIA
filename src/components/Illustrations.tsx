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
 * Bold hand-inked side-profile olive harvester in a tilted sunhat and solid Olive Ink
 * wide-leg overalls cradling a cream bowl overflowing with freshly picked olives.
 */
export function HarvesterIllustration({ className = 'w-52 h-auto', ...props }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 240 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Hand-drawn olive harvester carrying a bowl of olives"
      className={className}
      {...props}
    >
      {/* Tilted sunhat crown */}
      <path
        d="M52 44C47 31 59 18 74 22C82 24 87 29 90 34"
        fill="#fff4ec"
        stroke="currentColor"
        strokeWidth="3.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Tilted wide sunhat brim */}
      <path
        d="M36 66C32 56 54 35 84 24C108 15 124 16 126 23C128 31 106 47 78 59C54 69 40 73 36 66Z"
        fill="#fff4ec"
        stroke="currentColor"
        strokeWidth="3.8"
        strokeLinejoin="round"
      />

      {/* Side-profile head, bobbed hair & cheerful face looking right */}
      <path
        d="M68 58C64 68 62 79 53 84C64 87 74 84 80 76"
        fill="#fff4ec"
        stroke="currentColor"
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M78 44C92 40 105 46 107 58C113 61 114 67 108 70C106 79 97 85 84 84C77 83 74 79 74 74"
        fill="#fff4ec"
        stroke="currentColor"
        strokeWidth="3.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Hair swoop & ear/eye detail */}
      <path
        d="M84 46C89 54 88 64 80 72"
        stroke="currentColor"
        strokeWidth="3.4"
        strokeLinecap="round"
      />
      <circle cx="98" cy="57" r="3" fill="currentColor" />
      <path
        d="M95 72C99 74 103 73 105 70"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
      />

      {/* Solid Olive Ink mound of freshly picked olives overflowing the bowl */}
      <path
        d="M124 106C124 96 134 90 144 92C149 85 162 84 170 89C178 84 191 86 196 93C206 93 215 100 215 108H124V106Z"
        fill="currentColor"
      />

      {/* Cream rounded bowl held out to the right */}
      <path
        d="M118 107H220C216 140 198 158 170 158C144 158 124 140 118 107Z"
        fill="#fff4ec"
        stroke="currentColor"
        strokeWidth="3.8"
        strokeLinejoin="round"
      />

      {/* Solid Olive Ink wide-leg overalls / jumpsuit striding right */}
      <path
        d="M74 87L95 86C106 95 116 105 123 118L136 146C152 162 166 184 179 208H132L116 164L103 208H54C66 180 76 154 82 132C74 118 68 102 74 87Z"
        fill="currentColor"
      />

      {/* Cream-filled shoulder strap highlight + bent arm & hand gripping the bowl */}
      <path
        d="M79 90C71 95 69 107 79 121C90 135 106 138 124 134L142 130C147 132 156 132 163 128C168 125 167 119 161 118L152 117C157 114 156 109 150 110L135 113L122 114C110 114 102 106 94 94C90 88 84 87 79 90Z"
        fill="#fff4ec"
        stroke="currentColor"
        strokeWidth="3.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Subtle finger grooves on hand */}
      <path d="M150 122H161" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M149 127H159" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />

      {/* Back heeled boot */}
      <path
        d="M68 208V229H82V222H89L93 229H116C112 221 103 217 97 214L95 208H68Z"
        fill="#fff4ec"
        stroke="currentColor"
        strokeWidth="3.8"
        strokeLinejoin="round"
      />
      {/* Front heeled boot */}
      <path
        d="M144 208V229H158V222H165L169 229H193C188 221 180 217 173 214L171 208H144Z"
        fill="#fff4ec"
        stroke="currentColor"
        strokeWidth="3.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Two expressive cartoon olives with big googly eyes and happy smiles hanging from
 * a bold hand-inked leafy branch.
 */
export function HappyOlivesIllustration({
  className = 'w-52 h-auto',
  ...props
}: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 240 210"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Two smiling cartoon olives on a leafy branch"
      className={className}
      {...props}
    >
      {/* Bold hand-inked sweeping main branch + upward right twig */}
      <path
        d="M214 54C178 60 144 74 114 114"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M174 63C184 52 189 41 188 28"
        stroke="currentColor"
        strokeWidth="4.6"
        strokeLinecap="round"
      />

      {/* Upper-left pointed leaf with center vein */}
      <path
        d="M158 72C136 44 102 32 76 26C92 48 118 68 158 72Z"
        fill="#fff4ec"
        stroke="currentColor"
        strokeWidth="4.2"
        strokeLinejoin="round"
      />
      <path d="M90 34C112 46 134 58 152 69" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />

      {/* Lower-left pointed leaf with center vein */}
      <path
        d="M132 90C112 72 82 72 60 76C78 92 104 100 132 90Z"
        fill="#fff4ec"
        stroke="currentColor"
        strokeWidth="4.2"
        strokeLinejoin="round"
      />
      <path d="M72 80C90 84 110 86 126 89" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />

      {/* Stem to right olive */}
      <path
        d="M148 77C155 86 160 95 162 104"
        stroke="currentColor"
        strokeWidth="4.6"
        strokeLinecap="round"
      />

      {/* Left plump cartoon olive */}
      <ellipse
        cx="108"
        cy="152"
        rx="29"
        ry="38"
        transform="rotate(4 108 152)"
        fill="#fff4ec"
        stroke="currentColor"
        strokeWidth="4.8"
      />
      {/* Top stem dimple on left olive */}
      <path d="M101 124C107 121 114 121 119 125" stroke="currentColor" strokeWidth="3.6" strokeLinecap="round" />
      {/* Big expressive googly eyes on left olive */}
      <circle cx="99" cy="148" r="7.5" fill="#fff4ec" stroke="currentColor" strokeWidth="3.6" />
      <circle cx="100.5" cy="146.5" r="3" fill="currentColor" />
      <circle cx="118" cy="148" r="7.5" fill="#fff4ec" stroke="currentColor" strokeWidth="3.6" />
      <circle cx="119.5" cy="146.5" r="3" fill="currentColor" />
      {/* Sweet curved smile on left olive */}
      <path
        d="M97 162C102 171 114 171 120 162"
        stroke="currentColor"
        strokeWidth="3.8"
        strokeLinecap="round"
      />

      {/* Right slightly larger cartoon olive */}
      <ellipse
        cx="172"
        cy="142"
        rx="33"
        ry="43"
        transform="rotate(-8 172 142)"
        fill="#fff4ec"
        stroke="currentColor"
        strokeWidth="4.8"
      />
      {/* Top stem dimple on right olive */}
      <path d="M156 109C162 106 169 106 174 110" stroke="currentColor" strokeWidth="3.6" strokeLinecap="round" />
      {/* Big expressive googly eyes looking slightly left-up */}
      <ellipse cx="157" cy="136" rx="7.5" ry="9.5" fill="#fff4ec" stroke="currentColor" strokeWidth="3.6" />
      <circle cx="155.5" cy="137.5" r="3.2" fill="currentColor" />
      <ellipse cx="177" cy="133" rx="8.5" ry="10.5" fill="#fff4ec" stroke="currentColor" strokeWidth="3.6" />
      <circle cx="174.5" cy="134.5" r="3.4" fill="currentColor" />
      {/* Wide happy smile + tiny cheek dimple */}
      <path
        d="M161 153C167 160 177 159 182 152"
        stroke="currentColor"
        strokeWidth="3.8"
        strokeLinecap="round"
      />
      <path d="M185 153L188 156" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Full-bleed-left sweeping olive branch holding a giant solid Olive Ink olive with a
 * backward-cap character lounging casually underneath chunky bubble-outlined "FUN FACT" lettering.
 */
export function FunFactLoungerIllustration({
  className = 'w-full max-w-[540px] h-auto',
  ...props
}: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 560 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Fun Fact illustration of a character lounging on a giant olive"
      className={className}
      {...props}
    >
      <defs>
        <path id="fun-fact-bubble-arc" d="M 190 144 Q 326 68 456 144" />
      </defs>

      {/* Chunky hand-drawn bubble outlined arched "FUN FACT" */}
      <text
        fontSize="60"
        fontWeight="900"
        letterSpacing="0.04em"
        fontFamily="var(--font-apercu, sans-serif)"
        fill="#fff4ec"
        stroke="currentColor"
        strokeWidth="11"
        strokeLinejoin="round"
        paintOrder="stroke fill"
      >
        <textPath href="#fun-fact-bubble-arc" startOffset="50%" textAnchor="middle">
          FUN FACT
        </textPath>
      </text>

      {/* Four solid Olive Ink leaves sprouting along the sweeping branch */}
      {/* Upper-left long horizontal leaf */}
      <path
        d="M98 168C140 145 204 152 240 176C202 192 146 192 98 168Z"
        fill="currentColor"
      />
      {/* Upright leaf tucked behind the left shoulder of the olive */}
      <path
        d="M236 244C244 205 268 178 292 172C292 204 276 232 252 250L236 244Z"
        fill="currentColor"
      />
      {/* Lower-left drooping leaf */}
      <path
        d="M126 218C104 260 112 314 134 344C152 314 156 266 138 220L126 218Z"
        fill="currentColor"
      />
      {/* Lower-mid drooping leaf curving toward the olive */}
      <path
        d="M192 254C194 300 220 344 252 360C258 326 244 284 214 256L192 254Z"
        fill="currentColor"
      />

      {/* Thick sweeping cream-filled olive branch bleeding cleanly from the far-left edge */}
      <path
        d="M-12 96C62 128 118 176 154 220C188 260 226 274 276 268"
        stroke="currentColor"
        strokeWidth="22"
        strokeLinecap="round"
      />
      <path
        d="M-12 96C62 128 118 176 154 220C188 260 226 274 276 268"
        stroke="#fff4ec"
        strokeWidth="12"
        strokeLinecap="round"
      />

      {/* Giant plump solid Olive Ink olive */}
      <path
        d="M324 218C272 220 248 256 254 304C260 352 296 382 346 378C398 374 432 338 426 286C420 238 380 216 324 218Z"
        fill="currentColor"
      />
      {/* Bold curved cream specular highlight on right cheek of the giant olive */}
      <path
        d="M398 274C408 290 409 306 404 318"
        stroke="#fff4ec"
        strokeWidth="6.5"
        strokeLinecap="round"
      />

      {/* Chilled-out cartoon character lounging on top of the giant olive */}
      {/* Back leg stretched out right + sneaker */}
      <path
        d="M352 232L398 242L408 232C412 228 418 232 415 238L401 256L346 244"
        fill="#fff4ec"
        stroke="currentColor"
        strokeWidth="4.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Torso / t-shirt leaning slightly back */}
      <path
        d="M306 184L336 186L346 228L314 230L306 184Z"
        fill="#fff4ec"
        stroke="currentColor"
        strokeWidth="4.8"
        strokeLinejoin="round"
      />

      {/* Left arm propping weight back on top of the olive */}
      <path
        d="M309 190L292 216L278 220C273 221 273 229 280 230H300L314 206"
        fill="#fff4ec"
        stroke="currentColor"
        strokeWidth="4.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Bent front knee & leg + sneaker resting on olive */}
      <path
        d="M316 226L354 208C364 203 374 209 376 220L381 244L395 252C399 255 396 263 390 263H370L361 232L326 244C316 244 312 234 316 226Z"
        fill="#fff4ec"
        stroke="currentColor"
        strokeWidth="4.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Right arm draped casually over bent knee */}
      <path
        d="M332 188L374 200C382 203 386 211 380 216C374 220 366 215 362 210L334 202"
        fill="#fff4ec"
        stroke="currentColor"
        strokeWidth="4.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Head with backward baseball cap & cool sunglasses */}
      <circle
        cx="326"
        cy="168"
        r="16"
        fill="#fff4ec"
        stroke="currentColor"
        strokeWidth="4.8"
      />
      {/* Backward cap dome & rear brim */}
      <path
        d="M311 164C311 148 339 148 340 163H311Z"
        fill="#fff4ec"
        stroke="currentColor"
        strokeWidth="4.6"
        strokeLinejoin="round"
      />
      <path
        d="M312 162L299 167C296 168 297 173 302 173L313 170"
        fill="#fff4ec"
        stroke="currentColor"
        strokeWidth="4.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Sunglasses lens + little cheek nose */}
      <circle cx="332" cy="168" r="4.2" fill="currentColor" />
      <path d="M322 167H338" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" />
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
