# Daily Leaderboards: plan

Provisional name. Portfolio project: paste the share text of daily games, confirm a preview, and compete in private groups.

## Stack

Django REST Framework, PostgreSQL, React + TypeScript, Tailwind CSS, Docker Compose. One repository with `backend/` and `frontend/`.

## Product rules

- **Input:** pasting the game's share text is the only way to enter a result. The app shows a preview (game, score, grade) and saves only after confirmation.
- **Results are final:** one per user, game and puzzle. No editing or deleting.
- **Date:** a result counts for the date of its puzzle. It is accepted only while that puzzle is the current one in its game. Some games reset at local midnight, Noillirk at midnight UTC.
- **"Today"** uses the time zone of each user.
- **Grade:** every result becomes a grade from 1 to 10, minimum 1. A day's total is the **sum** of grades, to reward playing every game.
- **Average:** shown as an alternative to the sum, for every period. It divides by every possible game since the player joined, so a game that was not played counts as 0 out of 10.
- **Streak:** one per user. A day counts if at least one game was played, whatever the score. Today's missing result does not break it until midnight. The best streak is stored too.
- **Activity map:** one square per day, for the last 30 days. Colour depends on the day's total (the sum of its grades), so it rewards both playing more games and playing them well. One orange scale in four equal levels, up to 10 points per available game: with 9 games, 1 to 22, 23 to 45, 46 to 67, and 68 to 90. Grey if no games were played. Hover shows both numbers, such as "47.7 points, 7 of 9 games". A small "i" button explains the colours.
- **Groups:** private, joined by invite link. Any user can create one by giving it a name (up to 30 characters) and becomes its first member. Every member can copy the invite link. A user can be in several. The creator can remove members and renew the link. Results count from the day a member joins. Pasting an invite link shows the group's name and members before joining. Any member can leave, after confirming; they disappear from its leaderboard, and if they come back their results count from that new day. A group with no members left is deleted. Members can see each other's streaks and activity maps.
- **Leaderboards:** per game and combined; day, week (Monday to Sunday) and all time. Ties share a position.
- **Comments on results:** each game has short jokes in six levels (under 3, 3 to 4.9, 5 to 6.9, 7 to 8.9, 9 to 9.9, and 10). Low grades get acid humour, high grades get praise.
- **Accounts:** email and password, Django session cookies.
- **Language:** interface and code in English.

## Design

Approved mockup: `docs/design/mockup-3.html`. The page opens with one square per game, linking to the game's site. Pasting and the user's own streak come next. The leaderboard appears after choosing a group, as squares or as single-colour bars. The members' streaks are below it, folded until clicked. A perfect 10 and a new streak day each have an animation.

## Games

| Game | Read from share text | Grade |
|---|---|---|
| Krillion | points | points / 70 |
| MapTap | final score | points / 100 |
| Matinee Year | rating | same value |
| Matinee Film | points out of 50 | points / 5 |
| Eraly | points out of 700 | points / 70 |
| Huedle | points out of 1000 | points / 100 |
| Farflung | km out of 500 | km / 50 |
| Noillirk | coloured squares, not metres | points / 70 |
| The Daily Set | total time | 10 up to 0:30, then minus 1 per extra minute |

Noillirk squares: yellow 100, red 64, orange 32, green 16, blue 8, white 4, black 0.

The first three games are Krillion, MapTap and Matinee Year.

## Stages

1. Setup: tools, repository, Docker, first automated tests
2. Data: models and relations, with the SQL behind them
3. Accounts: sign-up and login with sessions
4. Results: parsers for the first three games, with tests
5. Profile: streak and activity map
6. Groups: invitations, permissions, leaderboards
7. Release: live site, demo account, README
8. Remaining six games

Later: Spanish, Google login, global leaderboard.

## Way of working

Vitto's project is also for learning: the owner writes the code; Claude explains concepts, gives examples, reviews, and handles repetitive configuration. Public GitHub repository, one branch and pull request per feature, tests on every change. Decisions are recorded in `docs/`. Prefer free hosting; compare current options at stage 7.
