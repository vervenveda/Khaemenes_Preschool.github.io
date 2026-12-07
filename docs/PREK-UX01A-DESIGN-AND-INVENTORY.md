# PREK-UX01A — Preschool design contract and application inventory

Date: 2026-12-07. Owner-approved direction: ages 3–5, accordion navigation on all landing pages, verify all applications and screen Kindergarten enrichment. Prior FA01B homepage remains intact. This increment is documentation and static inventory only; no application promoted or deleted.

## Design contract

- Keep native details/summary accordions on landing pages, collapsed by default; retain deep-link behavior, accessible labels, keyboard focus and touch access. Games retain unobstructed play surfaces; supporting menus/instructions use accordions where appropriate.
- Universal VNV header and compact translator remain canonical. Auto ticker only; no 333 ticker. Preserve canonical left/right toolbars; child navigation boundary separately audited.
- Child-facing instructions are short, concrete and picture-led; tap-to-hear via existing voice engine; no mandatory reading, hovering or precision gestures. Preserve accessible names and visible focus. Offer reduced motion and audio stop/replay.
- Proposed CSS targets: 77px identity, 55px main headings, 33px accordion/action labels, 29px supporting text, weight 400; 66–110px imagery; primary targets 88×88px where practical; 16–24px gaps; 3px borders, 7px corners. Responsive wrapping and contrast testing take precedence over rigid dimensions. Target 4.5:1 text contrast; use dark text on light pastel surfaces. Numerical targets are local design choices, not research mandates.
- Preserve free public play, learner IDs, existing storage schemas, catalog IDs, curriculum and mentor eligibility. No grades, competitive pressure, forced registration or purchase prompts on child surfaces. Donation accordion only adult-oriented homepage accordion; adult account/export/erase/enrollment tools belong in existing Parent Portal, with safe migration and no loss of functionality.
- Optional challenges for ready learners, not automatic promotion, readiness certification or changed enrollment. No Kindergarten link added until source/content, age suitability, touch/audio, storage isolation, navigation, privacy, offline and runtime checks pass.

## Inventory evidence

Preschool tree 347e426afc151887237a6da073886e8ee5ce6617; catalog blob 2249ee98465f922d5b45ada9cda01afd2f094cd1; Kindergarten tree 8b339daa7447e2e550225c05e0fc73b8a4a86754. Both tree responses untruncated. Preschool 55 app HTML files, 51 catalog entries (50 child, one grown-up), zero missing catalog file paths, four unlisted files. Kindergarten 21 app HTML files. File presence is not runtime certification. Shared reading, graduation, learning and profile routes are outside the apps-directory counts.

### Preschool catalog

| ID | Category | File |
|---|---|---|
| five-days-of-discovery | wonder | `apps/five-days-of-discovery.html` |
| abc-story-time-folder | letters | `apps/ABC_Story_Time/index.html` |
| art-color-studio-folder | art | `apps/Art_color_studio/index.html` |
| brush-teeth-folder | life | `apps/Life_skills_little_Tikes_How_to_Brush_Your_Teeth/index.html` |
| emotions-friendship-garden-folder | feelings | `apps/Life_skills_little_Tikes_Life_Skills_Emotions_Friendship_Garden/index.html` |
| sunny-abcs-folder | letters | `apps/Sunny_ABCs_123s_Storytime/index.html` |
| storybird-folder | words | `apps/reading_storybird_grove/index.html` |
| alphabet-adventure | letters | `apps/ABC_Alphabet_Adventure_index.html` |
| abc-bilingual | letters | `apps/ABC_bilingual_index.html` |
| abc-bubble | letters | `apps/ABC_bubble_adventure_index.html` |
| abc-cosmic | letters | `apps/ABC_cosmic_alphabet_index.html` |
| abc-match | letters | `apps/ABC_match_index.html` |
| abc-time | letters | `apps/ABC_time_index.html` |
| art-color-mixing | art | `apps/Art_color_mixing_index.html` |
| art-museum | art | `apps/Art_little_museum_index.html` |
| art-match-colors | art | `apps/Art_match_colors_index.html` |
| recipes | life | `apps/Life_Skills_kitchen_ resipes_index.html` |
| schoolwork | life | `apps/Life_Skills_schoolwork_index.html` |
| compass | life | `apps/Life_skills_compass_exploration_index.html` |
| support | grownup | `apps/Life_skills_donate_index.html` |
| life-skills-home | life | `apps/Life_skills_index.html` |
| kitchen-helper | life | `apps/Life_skills_kitchen_helper_index.html` |
| make-bed | life | `apps/Life_skills_make_bed_index.html` |
| organizer | life | `apps/Life_skills_organizer_index.html` |
| walk-dog | life | `apps/Life_skills_walk_dog_index.html` |
| music-staff | music | `apps/Music_staff_studio_index.html` |
| move-groove | movement | `apps/PE_move_n_groove_index.html` |
| spelling-game | words | `apps/Spelling_game_index.html` |
| spelling-journal | words | `apps/Spelling_journal_index.html` |
| spelling-safari | words | `apps/Spelling_safari_index.html` |
| drawing-tool | art | `apps/art_drawing_tool_index.html` |
| kindness | feelings | `apps/feelings_act_of_kindness_index.html` |
| feelings-game | feelings | `apps/feelings_game_index.html` |
| noetic-emotions | feelings | `apps/feelings_noetic_emotions_index.html` |
| joke-jar | wonder | `apps/joke_jar_index.html` |
| math-cloud | numbers | `apps/math_cloud_index.html` |
| piano | music | `apps/Music_piano_index.html` |
| numbers-1-12 | numbers | `apps/numbers_1-12_fun_index.html` |
| numbers-drag | numbers | `apps/numbers_drag_n_drop_index.html` |
| learn-word | words | `apps/reading_learnanewword_index.html` |
| sight-words | words | `apps/reading_sight_words_index.html` |
| shapes-game | numbers | `apps/shapes_game_index.html` |
| shapes-match | numbers | `apps/shapes_match_index.html` |
| weather-tots | wonder | `apps/weather_for_tots_index.html` |
| weather-adventure | wonder | `apps/weather_index.html` |
| moon-phase | wonder | `apps/weather_moon_phase_index.html` |
| solanar-weather | wonder | `apps/weather_solonarium_index.html` |
| wondercabinet | wonder | `apps/wondercabinet_index.html` |
| abc-adventure-hub | letters | `apps/ABC_adventure_hub_index.html` |
| cosmic-arabic | letters | `apps/cosmic_arabic_alphabet_quest_index.html` |
| little-worlds | wonder | `apps/little_worlds_promenade_index.html` |

### Unlisted Preschool files

- `apps/Art _resources_index.html` — Elementary art resource library with external destinations; reserve for adult review; do not expose wholesale.
- `apps/Feelings_emotional_explorer/index.html` — Elementary Psychology Garden; age-adaptation, privacy and content review needed.
- `apps/PE_move_n_groove_teacher_guide.html` — Teacher/caregiver observation guide; not a child game.
- `apps/Sunny_ABCs_123s_Storytime_index.html` — Older overlapping Sunny storytime implementation; compare behavior and legacy saved data before retirement.

### Kindergarten screening register

- `apps/ABC_curriculum_index.html` — Inventory only; source and suitability review pending.
- `apps/ABC_letter-lab.index.html` — Source-screened: letter recognition and writing; optional challenge, review points and motor demands.
- `apps/ABC_spelling_soup_index.html` — Inventory only; source and suitability review pending.
- `apps/ABC_story-sing-along.html` — Source-screened: spoken alphabet story and song; check duplication with Preschool Sunny and ABC Story Time.
- `apps/Breath_index.html` — Inventory only; source and suitability review pending.
- `apps/History_curriculum_index.html` — Inventory only; source and suitability review pending.
- `apps/Math_curriculum_index.html` — Inventory only; source and suitability review pending.
- `apps/Math_kinder_index.html` — Inventory only; source and suitability review pending.
- `apps/Math_space_index.html_index.html` — Inventory only; source and suitability review pending.
- `apps/Numbers_&_quiz_index.html` — Inventory only; source and suitability review pending.
- `apps/Numbers_1-12_index.html` — Source-screened: number recognition; compare existing Preschool numbers app.
- `apps/PE_curriculum_index.html` — Inventory only; source and suitability review pending.
- `apps/Spelling_safari_index.html` — Inventory only; source and suitability review pending.
- `apps/Weather_compass_index.html` — Inventory only; source and suitability review pending.
- `apps/Weather_planetarium_index.html` — Inventory only; source and suitability review pending.
- `apps/Weather_wizard_index.html` — Inventory only; source and suitability review pending.
- `apps/breathing-bubble_index.html` — Source-screened: short guided breathing; verify pause, comfort and no forced timing.
- `apps/kindergarten_math_cloud_index.html` — Inventory only; source and suitability review pending.
- `apps/math-garden_index.html` — Source-screened: title explicitly identifies first grade; defer pending content review.
- `apps/sink-or-float_index.html` — Source-screened: prediction and science exploration; review translation and external navigation.
- `apps/weather-match_index.html` — Source-screened: matching and speech; browser-wide high-score key and competitive feedback require review.

## Next acceptance gates

UX01B: My Favorites first, preserve underlying IDs and pin/remove behavior, child-friendly empty state, audible guidance, clear contrast and large illustrated tap targets. Then Reading Time, Learning Garden, Discovery Days, Explore & Play, Learning Rooms, Graduation Garden, All About Me, Support. Only after homepage approval follow routes to secondary pages. Check every app launch and return path, duplicates, catalog/ticker/directory counts, guest and enrolled states, tablet/desktop/mobile, offline and adult boundary. Record visual owner approval before retiring any legacy file.
