# Third-party material

KiarashFa includes or relies on the third-party material listed here. Each item stays under its own license, and the KFA Source-Available License does not apply to it.

## Software

Installed as npm packages and bundled into the static site at build time. Versions are the ones in `package-lock.json`.

| Name                                                                                   | Used for                                              | License |
| -------------------------------------------------------------------------------------- | ----------------------------------------------------- | ------- |
| [Astro](https://astro.build) 7.3.7                                                     | Page navigation and loading of interactive components | MIT     |
| [Svelte](https://svelte.dev) 5.57.2                                                    | Interactive components                                | MIT     |
| [@astrojs/svelte](https://docs.astro.build/en/guides/integrations-guide/svelte/) 9.1.2 | Loading Svelte components in the page                 | MIT     |
| [three.js](https://threejs.org/) 0.186.1                                               | Live 3D rendering of the mercury stage and emblems    | MIT     |
| [three-mesh-bvh](https://github.com/gkjohnson/three-mesh-bvh) 0.9.16                   | Fast geometry queries for the emblems                 | MIT     |
| [Tailwind CSS](https://tailwindcss.com) 4.3.3                                          | Base styles and utility classes                       | MIT     |

## Fonts

Downloaded from Fontsource at build time and served from the site itself, so no request goes to a font service at runtime. Copies of Bodoni Moda and Manrope in `scripts/brand/fonts/` are used only to draw the social card image, with their licenses in `scripts/brand/fonts/FONT-LICENSES.txt`.

| Font               | License | Source                                                                      |
| ------------------ | ------- | --------------------------------------------------------------------------- |
| Bodoni Moda        | OFL-1.1 | [indestructible-type/Bodoni](https://github.com/indestructible-type/Bodoni) |
| Cormorant Garamond | OFL-1.1 | [CatharsisFonts/Cormorant](https://github.com/CatharsisFonts/Cormorant)     |
| Manrope            | OFL-1.1 | [sharanda/manrope](https://github.com/sharanda/manrope)                     |

## Data and services

| Name               | Used for         | Terms                                                                                               |
| ------------------ | ---------------- | --------------------------------------------------------------------------------------------------- |
| Google Analytics 4 | Visit statistics | [Google Analytics Terms of Service](https://marketingplatform.google.com/about/analytics/terms/us/) |

## Media

Each icon in `src/assets/icons/` credits its source and license in a comment at the top of the file.

| Item                                     | Author or source                        | License                           | Changes     |
| ---------------------------------------- | --------------------------------------- | --------------------------------- | ----------- |
| `coffee.svg`, `github.svg`, `paypal.svg` | [Simple Icons](https://simpleicons.org) | CC0-1.0                           | None stated |
| `globe.svg`, `mail.svg`                  | [Lucide](https://lucide.dev)            | [ISC](https://lucide.dev/license) | None stated |

## License texts

<details>
<summary>MIT License</summary>

```
Copyright (c) 2021 Fred K. Schott (Astro, @astrojs/svelte)
Copyright (c) 2020 these people (https://github.com/sveltejs/kit/graphs/contributors) (parts of Astro that originate from SvelteKit)
Copyright (c) 2019-present, Yuxi (Evan) You and Vite contributors (parts of Astro that originate from Vite)
Copyright (c) 2016-2025 Svelte Contributors (https://github.com/sveltejs/svelte/graphs/contributors) (Svelte)
Copyright © 2010-2026 three.js authors (three.js)
Copyright (c) 2018 Garrett Johnson (three-mesh-bvh)
Copyright (c) Tailwind Labs, Inc. (Tailwind CSS)

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

</details>

<details>
<summary>SIL Open Font License 1.1</summary>

```
Copyright 2020 The Bodoni Moda Project Authors (https://github.com/indestructible-type/Bodoni)
Copyright 2015 The Cormorant Project Authors (github.com/CatharsisFonts/Cormorant)
Copyright 2019 The Manrope Project Authors (https://github.com/sharanda/manrope)

This Font Software is licensed under the SIL Open Font License, Version 1.1.
This license is copied below, and is also available with a FAQ at:
https://openfontlicense.org

-----------------------------------------------------------
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
-----------------------------------------------------------

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font creation
efforts of academic and linguistic communities, and to provide a free and
open framework in which fonts may be shared and improved in partnership
with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded,
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply
to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software components as
distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting,
or substituting -- in part or in whole -- any of the components of the
Original Version, by changing formats or by porting the Font Software to a
new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed, modify,
redistribute, and sell modified and unmodified copies of the Font
Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the corresponding
Copyright Holder. This restriction only applies to the primary font name as
presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to promote, endorse or advertise any
Modified Version, except to acknowledge the contribution(s) of the
Copyright Holder(s) and the Author(s) or with their explicit written
permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed entirely under this license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created
using the Font Software.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
OTHER DEALINGS IN THE FONT SOFTWARE.
```

</details>

<details>
<summary>ISC License</summary>

```
ISC License

Copyright (c) 2026 Lucide Icons and Contributors

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
```

</details>
