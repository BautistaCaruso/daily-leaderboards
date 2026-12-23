# Daily Leaderboards: plan

Provisional name. Portfolio project: paste the share text of daily games, confirm a preview, and compete in private groups.

## Stack

Django REST Framework, PostgreSQL, React + TypeScript, Tailwind CSS, Docker Compose. One repository with `backend/` and `frontend/`.

## Product rules

- **Input:** the user pastes the game's share text. The app shows a preview (game, score, grade) and saves only after confirmation.
- **Results are final:** one per user, game and puzzle. No editing or deleting.
- **Date:** a result counts for the date of its puzzle. It is accepted only while that puzzle is the current one in its game. Some games reset at local midnight, Noillirk at midnight UTC.
- **"Today"** uses the time zone of each user.
- **Grade:** every result becomes a grade from 1 to 10, minimum 1. A day's total is the **sum** of grades, to reward playing every game.
- **Streak:** one per user. A day counts if at least one game was played, whatever the score. Today's missing result does not break it until midnight. The best streak is stored too.
- **Activity map:** one square per day, from red (few games) to green (all games), empty if none. Colour depends on games played / games available that day. Hover shows the count, such as "5 of 9".
- **Groups:** private, joined by invite link. A user can be in several. The creator can remove members and renew the link. Results count from the day a member joins.
- **Leaderboards:** per game and combined; day, week (Monday to Sunday) and all time. Ties share a position.
- **Accounts:** email and password, Django session cookies.
- **Language:** interface and code in English.

## Games

| Game | Read from share text | Grade |
|---|---|---|
| Krillion | points | points / 70 |
| MapTap | final score | points / 100 |
| Matinee /s | rating | same value |
| Matinee /g | points out of 50 | points / 5 |
| Eraly | points out of 700 | points / 70 |
| Huedle | points out of 1000 | points / 100 |
| Farflung | km out of 500 | km / 50 |
| Noillirk | coloured squares, not metres | points / 70 |
| The Daily Set | total time | 10 up to 0:30, then minus 1 per extra minute |

Noillirk squares: yellow 100, red 64, orange 32, green 16, blue 8, white 4, black 0.

The first three games are Krillion, MapTap and Matinee /s.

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
