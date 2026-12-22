# superfill.ai

## 1.0.4

### Patch Changes

- Recognize form labels and hints that span multiple elements. Keep labels and radio groups separate when web components reuse IDs or field names from the surrounding page.
- Fix Firefox form detection on pages with radio buttons or dropdowns.

## 1.0.3

### Patch Changes

- Disable Firefox build minification, remove two unsupported permissions and verify that the submitted source rebuilds every file in the Firefox package.

## 1.0.2

### Patch Changes

- Fix interference with Cloudflare Turnstile and other web components by preserving closed shadow roots. Autofill now uses native extension APIs to find fields without changing page behavior.

## 1.0.1

### Patch Changes

- [#123](https://github.com/superfill-ai/superfill.ai/pull/123) [`f03fb76`](https://github.com/superfill-ai/superfill.ai/commit/f03fb762ce60f3bbcb13f85dc4ade6bd5c4b68d1) Thanks [@mikr13](https://github.com/mikr13)! - feat: implement update tour logic and options page handling

- [#124](https://github.com/superfill-ai/superfill.ai/pull/124) [`2ba2ded`](https://github.com/superfill-ai/superfill.ai/commit/2ba2ded9cf76968c33a070bbca486d98ecbe0d85) Thanks [@mikr13](https://github.com/mikr13)! - Harden form parsing and fill verification across DOM and CDP paths.

## 1.0.0

### Major Changes

- [#116](https://github.com/superfill-ai/superfill.ai/pull/116) [`eb872ae`](https://github.com/superfill-ai/superfill.ai/commit/eb872ae634cc24f8deea5d9a7638cfbf2f42f22a) Thanks [@pratham-kpatil](https://github.com/pratham-kpatil)! - Updated the deduplication logic to give the preview of the new and existing duplicate memory in the UI

### Minor Changes

- [#116](https://github.com/superfill-ai/superfill.ai/pull/116) [`eb872ae`](https://github.com/superfill-ai/superfill.ai/commit/eb872ae634cc24f8deea5d9a7638cfbf2f42f22a) Thanks [@pratham-kpatil](https://github.com/pratham-kpatil)! - Updated doc parser prompt to stop redundant memory creation and added logic for deduplication of memory

### Patch Changes

- [#115](https://github.com/superfill-ai/superfill.ai/pull/115) [`76f620d`](https://github.com/superfill-ai/superfill.ai/commit/76f620da22276a7efb358404412dd119d5d43e61) Thanks [@mikr13](https://github.com/mikr13)! - feat: refactor telemetry code

- [#116](https://github.com/superfill-ai/superfill.ai/pull/116) [`eb872ae`](https://github.com/superfill-ai/superfill.ai/commit/eb872ae634cc24f8deea5d9a7638cfbf2f42f22a) Thanks [@pratham-kpatil](https://github.com/pratham-kpatil)! - add observability in the document parser

- [#115](https://github.com/superfill-ai/superfill.ai/pull/115) [`76f620d`](https://github.com/superfill-ai/superfill.ai/commit/76f620da22276a7efb358404412dd119d5d43e61) Thanks [@mikr13](https://github.com/mikr13)! - feat: cdp functionality added

## 0.2.9

### Patch Changes

- [`55e6725`](https://github.com/superfill-ai/superfill.ai/commit/55e67250d611647440162d143e90cdf37514d0d9) Thanks [@mikr13](https://github.com/mikr13)! - fix: update theme handling and improve CSS styles for preview component

## 0.2.8

### Patch Changes

- fix: sync fixes

## 0.2.7

### Patch Changes

- chore: packages versions upgrade

## 0.2.6

### Patch Changes

- feat: subscription service added

## 0.2.5

### Patch Changes

- [#103](https://github.com/superfill-ai/superfill.ai/pull/103) [`6a446f3`](https://github.com/superfill-ai/superfill.ai/commit/6a446f3aab15fcbb88b86f3e2bbbe83db7fa36e2) Thanks [@mikr13](https://github.com/mikr13)! - refactor(SUP-24): migrate to telemetry-helpers for observability and remove langfuse integration

- [#102](https://github.com/superfill-ai/superfill.ai/pull/102) [`3b18c15`](https://github.com/superfill-ai/superfill.ai/commit/3b18c1550905b8d378d2fc7993bfd9d5ce1191f1) Thanks [@arjun-veer](https://github.com/arjun-veer)! - fix: auto capture

## 0.2.4

### Patch Changes

- [#100](https://github.com/superfill-ai/superfill.ai/pull/100) [`708feda`](https://github.com/superfill-ai/superfill.ai/commit/708fedaacda58dc9df97181967e9a75103aaac68) Thanks [@mikr13](https://github.com/mikr13)! - fix: search bar in country dropdown

- [#101](https://github.com/superfill-ai/superfill.ai/pull/101) [`90df469`](https://github.com/superfill-ai/superfill.ai/commit/90df4698979103fa29b79979da584e3689c9f90a3) Thanks [@mikr13](https://github.com/mikr13)! - fix: add PDF.js worker file handling and update document parser to use browser runtime URL

## 0.2.3

### Patch Changes

- [#91](https://github.com/superfill-ai/superfill.ai/pull/91) [`203c22a`](https://github.com/superfill-ai/superfill.ai/commit/203c22a570925a957085bd953f45fe7a188d3e6c) Thanks [@arjun-veer](https://github.com/arjun-veer)! - feat: added ability to turn off inline fill trigger from form itself

- [#69](https://github.com/superfill-ai/superfill.ai/pull/69) [`c7415ee`](https://github.com/superfill-ai/superfill.ai/commit/c7415eef90625b66d5a05bce59cd07f74898a1f7) Thanks [@Andro-human](https://github.com/Andro-human) & [@mikr13](https://github.com/mikr13)! - feat(SUP-5): scraping of linkedin & PDF

## 0.2.2

### Patch Changes

- [#60](https://github.com/superfill-ai/superfill.ai/pull/60) [`03cf7e0`](https://github.com/superfill-ai/superfill.ai/commit/03cf7e094f4bde413c5615f59e5c0b31b6fb2ab0) Thanks [@mikr13](https://github.com/mikr13)! - feat: implement onboarding and update tours with new dialogs and tour management

- [`274eb3d`](https://github.com/superfill-ai/superfill.ai/commit/274eb3d83e0ae25ddf24d5fd31ad48a3eb158b9c) Thanks [@mikr13](https://github.com/mikr13)! - chore: migrate to tsgo, add extensions recommendations and update dependencies

- [#61](https://github.com/superfill-ai/superfill.ai/pull/61) [`70a0b3f`](https://github.com/superfill-ai/superfill.ai/commit/70a0b3fc403e71a719654f0af5c067e14e3aa332) Thanks [@mikr13](https://github.com/mikr13)! - feat: add memory capture settings and prompt for form submissions

## 0.2.1

### Patch Changes

- chore: update deps

## 0.2.0

### Minor Changes

- [#45](https://github.com/superfill-ai/superfill.ai/pull/45) [`c66a8dd`](https://github.com/superfill-ai/superfill.ai/commit/c66a8dd58796a5d8b93ea5fb4ef835f6cc48cb83) Thanks [@mikr13](https://github.com/mikr13)! - feat: capture user filled memories automatically - WIP

- [#30](https://github.com/superfill-ai/superfill.ai/pull/30) [`9cf76d8`](https://github.com/superfill-ai/superfill.ai/commit/9cf76d83ed0a6017bb16ddabcdd95f38d1a5133a) Thanks [@mikr13](https://github.com/mikr13)! - refactor: key management to use offscreen document for encryption and decryption

### Patch Changes

- [#45](https://github.com/superfill-ai/superfill.ai/pull/45) [`c66a8dd`](https://github.com/superfill-ai/superfill.ai/commit/c66a8dd58796a5d8b93ea5fb4ef835f6cc48cb83) Thanks [@pratham-kpatil](https://github.com/pratham-kpatil)! - Added support for radio, checkbox and select

- [#45](https://github.com/superfill-ai/superfill.ai/pull/45) [`c66a8dd`](https://github.com/superfill-ai/superfill.ai/commit/c66a8dd58796a5d8b93ea5fb4ef835f6cc48cb83) Thanks [@Andro-human](https://github.com/Andro-human) & [@sweta-tw](https://github.com/sweta-tw)! - feat: implement fill trigger functionality with in-field button

- [#45](https://github.com/superfill-ai/superfill.ai/pull/45) [`c66a8dd`](https://github.com/superfill-ai/superfill.ai/commit/c66a8dd58796a5d8b93ea5fb4ef835f6cc48cb83) Thanks [@arjun-veer](https://github.com/arjun-veer)! - feat: save memories directly from preview manager

## 0.1.8

### Patch Changes

- [`f5e21fb`](https://github.com/superfill-ai/superfill.ai/commit/f5e21fb5e9a6e8430acb88c31ab1be66806f9fd7) Thanks [@mikr13](https://github.com/mikr13)! - fix: update answer display in AIMatcher to show full answer instead of truncated version

## 0.1.7

### Patch Changes

- [#20](https://github.com/superfill-ai/superfill.ai/pull/20) [`8b20ca6`](https://github.com/superfill-ai/superfill.ai/commit/8b20ca6644927eff6ee427d03f5ad13762cde13a) Thanks [@pratham-kpatil](https://github.com/pratham-kpatil)! - - removed memory usage tracking

- [`33d249d`](https://github.com/superfill-ai/superfill.ai/commit/33d249d3c4856028049a3e1fd49f6b5a0e4664c6) Thanks [@mikr13](https://github.com/mikr13)! - feat: add API key URL to provider configuration and update UI to display link

- [#18](https://github.com/superfill-ai/superfill.ai/pull/18) [`a4a1992`](https://github.com/superfill-ai/superfill.ai/commit/a4a1992a6283f0fe020a15f3c8c74e00335b40ce) Thanks [@Andro-human](https://github.com/Andro-human)! - fix(onboarding): improve country and phone number field handling

- [#20](https://github.com/superfill-ai/superfill.ai/pull/20) [`8b20ca6`](https://github.com/superfill-ai/superfill.ai/commit/8b20ca6644927eff6ee427d03f5ad13762cde13a) Thanks [@pratham-kpatil](https://github.com/pratham-kpatil)! - - Updated prompt to deal in compound input fields

  - Made prompt lenient to make it more flexible to fill generic info\
  - Made change to handle a memory id as string or array (A field can be mapped to multiple memory ids)

- [#17](https://github.com/superfill-ai/superfill.ai/pull/17) [`f687093`](https://github.com/superfill-ai/superfill.ai/commit/f687093105ea165079a18a9d309ddd3d8c1ff271) Thanks [@mikr13](https://github.com/mikr13)! - feat: implement CORS dialog and enhance form field detection quality

## 0.1.6

### Patch Changes

- [`5da8cff`](https://github.com/superfill-ai/superfill.ai/commit/5da8cff987324cec8328eb5685fe5965c4c81a0c) Thanks [@mikr13](https://github.com/mikr13)! - feat: animations added for sidebar and improved card styles

## 0.1.5

### Patch Changes

- [`3dcfe9e`](https://github.com/superfill-ai/superfill.ai/commit/3dcfe9e2e9be004f485319f7ffc11c569ac675ab) Thanks [@mikr13](https://github.com/mikr13)! - fix: correct onboarding completion logic based on stored memories

- [`66aec2f`](https://github.com/superfill-ai/superfill.ai/commit/66aec2f26050785db9a6b0cdcad23da811fda767) Thanks [@mikr13](https://github.com/mikr13)! - fix: update onboarding logic to check for stored memories before completion

## 0.1.4

### Patch Changes

- [`89a198b`](https://github.com/superfill-ai/superfill.ai/commit/89a198b3f323727537be4efab8b4a03ef2b71649) Thanks [@mikr13](https://github.com/mikr13)! - fix: update country selection logic to match by name instead of alpha3 code

## 0.1.3

### Patch Changes

- [#15](https://github.com/superfill-ai/superfill.ai/pull/15) [`c5068d3`](https://github.com/superfill-ai/superfill.ai/commit/c5068d36240dbeb15d6af01cb406818046f95444) Thanks [@mikr13](https://github.com/mikr13)! - feat: implement onboarding flow with user data collection and storage

- [`ca23098`](https://github.com/superfill-ai/superfill.ai/commit/ca2309801d20b763f8aec10c4eb1e32bb9523b6b) Thanks [@pratham-kpatil](https://github.com/pratham-kpatil)! - fix: update descriptions for AI provider and autofill settings for clarity

- [`ed5520a`](https://github.com/superfill-ai/superfill.ai/commit/ed5520a99db0e453da7cec9326024b8b354d0271) Thanks [@Andro-human](https://github.com/Andro-human)! - fix: API key visibility toggle in settings

- [`fc95606`](https://github.com/superfill-ai/superfill.ai/commit/fc95606492b382cc6590745940e7add0e0f6f01b) Thanks [@mikr13](https://github.com/mikr13)! - refactor: enable debug logging in AI services and categorization

## 0.1.2

### Patch Changes

- [`851bd03`](https://github.com/superfill-ai/superfill.ai/commit/851bd03517d6a872b12a58d1e2fa12bf4e0f3227) Thanks [@mikr13](https://github.com/mikr13)! - refactor: migrate AI settings management to storage and remove zustand store

- [`3f58a93`](https://github.com/superfill-ai/superfill.ai/commit/3f58a93d311c7d8c0652cd36a49f17369eaf518a) Thanks [@mikr13](https://github.com/mikr13)! - refactor: migrate session and form mappings management to storage and remove zustand stores

- [`24d5fcd`](https://github.com/superfill-ai/superfill.ai/commit/24d5fcdfbf45adc6b64c0bb3b5c2a4814f55715a) Thanks [@mikr13](https://github.com/mikr13)! - refactor: migrate memory management to hooks and remove zustand store

- [`ab49f4b`](https://github.com/superfill-ai/superfill.ai/commit/ab49f4b55f7adadb268eab009f120c31cf65c817) Thanks [@mikr13](https://github.com/mikr13)! - refactor: migrate UI settings management to storage and remove unused store

## 0.1.1

### Patch Changes

- [#12](https://github.com/superfill-ai/superfill.ai/pull/12) [`204b538`](https://github.com/superfill-ai/superfill.ai/commit/204b5386bb9a48e40de9e9f6188e7dab52835292) Thanks [@mikr13](https://github.com/mikr13)! - feat: implement form mappings, memories, sessions, and UI settings stores with zustand

- [`f000856`](https://github.com/superfill-ai/superfill.ai/commit/f000856459704b5cf3e585c1c35f6d5b4518bd32) Thanks [@mikr13](https://github.com/mikr13)! - feat: enhance state management in AI, data, and UI settings stores with storage synchronization

- [#11](https://github.com/superfill-ai/superfill.ai/pull/11) [`408c2bf`](https://github.com/superfill-ai/superfill.ai/commit/408c2bfb6ec1be35c95418bbd0ca6514e820d309) Thanks [@pratham-kpatil](https://github.com/pratham-kpatil)! - - Resolved the issue of state mamnagent for autofill service and content index
  - Updated autofill-services.ts, content/index.tsUpdated autofill-services.ts to read the state directly from local storage

## 0.1.0

### Minor Changes

- [#7](https://github.com/superfill-ai/superfill.ai/pull/7) [`8614481`](https://github.com/superfill-ai/superfill.ai/commit/861448159196c3cee5d83f1ae1114962abb07d31) Thanks [@pratham-kpatil](https://github.com/pratham-kpatil)! - - Added feature to fetch website context
  - Website context is used in ai matching stage to improve the field mapping
  - Website context is used to rephrase the answers if required
  - AI prompts have been enhanced with specific rules and instructions for contextual rephrasing

### Patch Changes

- [#10](https://github.com/superfill-ai/superfill.ai/pull/10) [`f1ff97b`](https://github.com/superfill-ai/superfill.ai/commit/f1ff97bb5ef73fd95e2a5580d3960d0b599c65d8) Thanks [@mikr13](https://github.com/mikr13)! - refactor: state management refac of zustand & storage

- [`e00c23f`](https://github.com/superfill-ai/superfill.ai/commit/e00c23fdfca0db5fd95c262530015ec28d116a04) Thanks [@mikr13](https://github.com/mikr13)! - feat: update Tailwind CSS dependencies and integrate Vite plugin

- [#7](https://github.com/superfill-ai/superfill.ai/pull/7) [`8614481`](https://github.com/superfill-ai/superfill.ai/commit/861448159196c3cee5d83f1ae1114962abb07d31) Thanks [@pratham-kpatil](https://github.com/pratham-kpatil)! - feat(autofill): Implement user choice for AI-rephrased memories

  This commit enhances the autofill preview by allowing users to choose between the AI-rephrased suggestion and their original stored memory.

  - **UI Toggle**: The preview component now includes a toggle button to switch between the "AI Rephrased Memory" and "Original Memory" views. The UI dynamically updates labels and styles to reflect the current selection.

  - **Manual Fill**: The manual "Fill Selected" action now respects the user's choice. The `preview-manager` has been updated to fill the form with the value selected in the UI (original or rephrased).

  - **Autopilot Logic**: The `autopilot-manager` is updated to consistently use the `rephrasedValue` when available, ensuring predictable behavior in automated mode.

- [#6](https://github.com/superfill-ai/superfill.ai/pull/6) [`cc999d9`](https://github.com/superfill-ai/superfill.ai/commit/cc999d942c4faac3143f6906227dfd5015733674) Thanks [@sweta-tw](https://github.com/sweta-tw)! - refactor: remove simple field mapping logic for autofill

- [`381837d`](https://github.com/superfill-ai/superfill.ai/commit/381837d4945111b2922c5825b14238d105d6258d) Thanks [@mikr13](https://github.com/mikr13)! - fix: firefox csp issue fixed

- [#8](https://github.com/superfill-ai/superfill.ai/pull/8) [`67f5a7e`](https://github.com/superfill-ai/superfill.ai/commit/67f5a7e726f207b9cb89a4b9de71f923ba65c638) Thanks [@pratham-kpatil](https://github.com/pratham-kpatil)! - Automatically Refresh model list on API key add/change

## 0.0.8

### Patch Changes

- [`b8f06ba`](https://github.com/superfill-ai/superfill.ai/commit/b8f06ba2386bb2657735fa842f4d07a0c9fd1a2c) Thanks [@mikr13](https://github.com/mikr13)! - feat: add Ollama AI provider support and enhance connection validation

## 0.0.7

### Patch Changes

- [`177e49a`](https://github.com/superfill-ai/superfill.ai/commit/177e49a91f765d5a23904621077444701a602769) Thanks [@mikr13](https://github.com/mikr13)! - fix: improve browser fingerprinting details

- [`26818ef`](https://github.com/superfill-ai/superfill.ai/commit/26818efce824e3ccfba351e529f875f15346773c) Thanks [@mikr13](https://github.com/mikr13)! - refactor: streamline entry form logic and enhance categorization with AI integration

- [`2bebfdd`](https://github.com/superfill-ai/superfill.ai/commit/2bebfddfc70b26752bd0328a50927a28bca92e9e) Thanks [@mikr13](https://github.com/mikr13)! - refactor: update API key handling to save with model and streamline provider settings

## 0.0.6

### Patch Changes

- [`b5a26e2`](https://github.com/superfill-ai/superfill.ai/commit/b5a26e2) Thanks [pratham-kpatil](https://github.com/pratham-kpatil) - fix: delete saved API keys and provider list not updating

- [`f728a8c`](https://github.com/superfill-ai/superfill.ai/commit/f728a8cbecc8930885d3580fa8f4a27d31244c08) Thanks [@mikr13](https://github.com/mikr13)! - feat: top used tags & click-to-add functionality

## 0.0.5

### Patch Changes

- [`e4ddebc`](https://github.com/superfill-ai/superfill.ai/commit/e4ddebca87f78df9077d3708d26bb560868b4cf5) Thanks [@mikr13](https://github.com/mikr13)! - chore: remove release workflow configuration

- [`2b2680f`](https://github.com/superfill-ai/superfill.ai/commit/2b2680f7277ba14999b62ea78228fa133dcfc87b) Thanks [@mikr13](https://github.com/mikr13)! - fix: update release workflow to build and upload extension artifacts with versioning

- [`d7ce326`](https://github.com/superfill-ai/superfill.ai/commit/d7ce3265ffd2396d2206a6b30d7ecdb972d83ac3) Thanks [@mikr13](https://github.com/mikr13)! - fix: add permissions for contents and pull-requests in release workflow

- [`f61164e`](https://github.com/superfill-ai/superfill.ai/commit/f61164eed2b5d15973fcef9b2e606a79295104f6) Thanks [@mikr13](https://github.com/mikr13)! - fix: update README to reflect completion of autopilot mode and add browser native autofill integration

- [`06e291b`](https://github.com/superfill-ai/superfill.ai/commit/06e291bde96fc16c6dbc9fd72463ab52d0ccbd8d) Thanks [@mikr13](https://github.com/mikr13)! - fix: restructure icon definitions in wxt.config.ts for clarity

- [`63fd49a`](https://github.com/superfill-ai/superfill.ai/commit/63fd49abe67b113dd028a84f974d3a4fe2d6bf2e) Thanks [pratham-kpatil](https://github.com/pratham-kpatil) - feat: AI rephrase questions/answers on memory creation

## 0.0.4

### Patch Changes

- feat: add installation listener to open settings and handle missing API key in autofill

## 0.0.3

### Patch Changes

- Initial release with core autofill functionality
- Memory management system with import/export
- Basic settings page for API keys and preferences
- Autofill support with autopilot & preview modes
