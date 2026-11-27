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
 * Hand-inked felt-pen illustration: sweeping tapered olive branch bleeding from the left edge,
 * giant solid Olive Ink olive, lounging cap-wearing character, and hand-lettered bubble "FUN FACT".
 */
export function FunFactLoungerIllustration({
  className = 'w-full max-w-[560px] h-auto',
  ...props
}: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 600 410"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Hand-drawn Fun Fact illustration of a character lounging on a giant olive"
      className={className}
      {...props}
    >
      <defs>
        {/* Subtle organic ink-pen edge displacement so strokes feel hand-drawn on paper */}
        <filter id="fun-fact-ink" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.045"
            numOctaves="2"
            seed="7"
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale="2.1"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>

      <g filter="url(#fun-fact-ink)">
        {/* Hand-lettered organic bubble "FUN FACT" paths (no computer font) */}
        <g
          fill="#fff4ec"
          stroke="currentColor"
          strokeWidth="5.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* F */}
          <path d="M240 62C251 54 266 49 276 52C281 54 282 63 275 66C267 69 258 72 252 77L255 86C262 81 271 78 278 81C283 84 282 92 275 95C268 97 262 100 258 103L265 123C267 129 260 135 253 132C248 130 245 119 241 104C236 86 232 69 240 62Z" />

          {/* U */}
          <path d="M286 48C292 45 299 49 300 57C302 72 303 86 307 90C312 94 318 89 319 77C320 65 318 52 320 44C322 38 331 38 333 46C336 62 337 83 331 96C324 109 306 113 296 102C287 92 284 70 283 55C283 51 284 49 286 48Z" />

          {/* N */}
          <path d="M342 36C348 33 356 38 361 48C365 55 369 63 372 68C372 56 373 42 375 34C377 27 387 28 388 37C390 54 387 79 384 91C382 98 372 99 367 91C362 83 357 73 354 67C354 78 355 89 354 96C353 102 343 103 341 95C339 78 337 42 342 36Z" />

          {/* F */}
          <path d="M412 31C424 29 441 31 449 35C454 38 453 47 445 48C436 49 428 49 423 51L422 61C431 60 441 61 446 65C450 69 447 77 440 77C432 77 426 77 421 78L418 98C416 105 406 105 405 97C404 82 406 38 412 31Z" />

          {/* A */}
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M466 36C473 33 482 37 485 48C490 67 492 94 490 107C489 114 479 115 476 108L474 96L461 95L457 106C454 113 444 110 445 102C448 84 456 42 466 36ZM465 81L473 82L471 58L465 81Z"
          />

          {/* C */}
          <path d="M532 51C521 44 507 52 501 70C494 89 496 112 508 118C519 123 531 113 534 100C536 93 526 89 522 96C519 102 515 104 512 102C509 100 509 86 514 75C518 65 524 61 528 65C532 69 540 67 540 59C539 55 536 53 532 51Z" />

          {/* T */}
          <path d="M549 58C563 59 580 62 588 67C593 70 591 81 583 81C577 81 573 80 569 79L555 123C552 130 541 126 543 118L555 77C550 76 545 75 542 72C539 67 542 57 549 58Z" />
        </g>

        {/* Four hand-drawn solid Olive Ink leaves sprouting organically along the branch */}
        {/* Upper-left broad horizontal leaf */}
        <path
          d="M118 122C162 104 234 114 278 148C234 166 168 164 118 122Z"
          fill="currentColor"
        />
        {/* Upright leaf rising behind the olive's left shoulder */}
        <path
          d="M276 238C280 194 306 154 338 140C336 178 320 218 294 244L276 238Z"
          fill="currentColor"
        />
        {/* Lower-left drooping leaf */}
        <path
          d="M158 198C136 244 138 308 164 338C184 306 188 248 168 200L158 198Z"
          fill="currentColor"
        />
        {/* Lower-mid drooping leaf curving down-right */}
        <path
          d="M234 248C226 296 254 352 296 368C304 330 286 278 250 248L234 248Z"
          fill="currentColor"
        />

        {/* Tapered hand-inked hollow cream branch bleeding cleanly from the far-left edge */}
        <path
          d="M-8 38C64 68 118 110 162 162C202 208 246 234 316 234L314 256C236 258 186 226 144 176C102 126 52 88 -10 62Z"
          fill="#fff4ec"
          stroke="currentColor"
          strokeWidth="5.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Giant plump solid Olive Ink olive */}
        <path
          d="M376 200C316 200 288 238 296 294C304 348 348 384 404 378C464 372 500 330 492 272C484 222 438 198 376 200Z"
          fill="currentColor"
        />
        {/* Small cream highlight oval on top-left of olive under propped arm */}
        <path
          d="M336 223C346 219 356 220 361 223C354 227 342 228 336 223Z"
          fill="#fff4ec"
        />
        {/* Bold curved cream specular highlight on right cheek of giant olive */}
        <path
          d="M466 256C477 274 479 292 475 304"
          stroke="#fff4ec"
          strokeWidth="8"
          strokeLinecap="round"
        />

        {/* Hand-drawn cartoon character lounging casually on top of the giant olive */}
        {/* Back leg stretched right + upturned sneaker */}
        <path
          d="M412 208L460 222L472 208C476 204 483 208 480 214L464 236L408 222"
          fill="#fff4ec"
          stroke="currentColor"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Right arm draped casually over bent knee with finger notches */}
        <path
          d="M392 158L442 172C450 175 452 186 444 191C438 194 431 190 427 185L390 174"
          fill="#fff4ec"
          stroke="currentColor"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M442 180L445 188" stroke="currentColor" strokeWidth="3.6" strokeLinecap="round" />
        <path d="M435 182L438 190" stroke="currentColor" strokeWidth="3.6" strokeLinecap="round" />

        {/* Short-sleeve t-shirt torso leaning back slightly */}
        <path
          d="M362 152C374 148 390 150 400 158L394 176L388 174L394 202L364 212L356 178L350 174L362 152Z"
          fill="#fff4ec"
          stroke="currentColor"
          strokeWidth="5"
          strokeLinejoin="round"
        />

        {/* Left arm emerging from sleeve and propping palm/fingers on top of the olive */}
        <path
          d="M352 170L340 194L329 196C323 197 322 207 329 210H348L362 180"
          fill="#fff4ec"
          stroke="currentColor"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M326 201H336" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" />
        <path d="M326 206H335" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" />

        {/* Bent front knee & leg + sneaker resting cleanly on olive */}
        <path
          d="M366 208L410 184C420 178 432 184 435 196L440 226L454 234C459 238 456 246 448 246H426L418 210L382 226C372 228 364 218 366 208Z"
          fill="#fff4ec"
          stroke="currentColor"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Ankle cuff line */}
        <path d="M424 227L439 224" stroke="currentColor" strokeWidth="4.2" strokeLinecap="round" />

        {/* Head with round side nose, backward cap & cool sunglasses */}
        <path
          d="M370 130C370 118 396 118 398 130C405 131 407 139 400 142C397 151 388 156 379 154C370 152 366 142 370 130Z"
          fill="#fff4ec"
          stroke="currentColor"
          strokeWidth="5"
          strokeLinejoin="round"
        />
        {/* Backward baseball cap dome & rear brim */}
        <path
          d="M367 130C366 110 398 108 399 128L367 130Z"
          fill="#fff4ec"
          stroke="currentColor"
          strokeWidth="5"
          strokeLinejoin="round"
        />
        <path
          d="M367 128L353 135C350 137 352 142 357 142L369 138"
          fill="#fff4ec"
          stroke="currentColor"
          strokeWidth="4.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Sunglasses lens with little cream glint & dark hair tuft */}
        <circle cx="388" cy="135" r="5.5" fill="currentColor" />
        <circle cx="386.5" cy="133.5" r="1.8" fill="#fff4ec" />
        <path d="M375 134H396" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" />
        <path d="M375 130L376 138" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" />
      </g>
    </svg>
  );
}

/**
 * Thin 1.5px Olive Ink dashed organic oval ring circling the active cooking verb.
 */
export function HandDrawnOvalSvg({ className = 'w-full h-full', ...props }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 240 112"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <ellipse
        cx="120"
        cy="56"
        rx="112"
        ry="48"
        transform="rotate(-3 120 56)"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeDasharray="3 3.5"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
