With help and references from [This React + Elysia crud example](https://github.com/tanishqmanuja/todos-react-elysia)

# JIRA but with JUDI

You can't get your task out because you don't feel motivated enough? Or is a coworker taking too long to complete that Jira ticket that your task is completely dependent on? Fear not, as we found the perfect solution to both problems of both sides! 

### INTRODUCING JIRA but with betting.

It's simple really! The reward is apparent for both sides! Created a Jira ticket and your coworker confirm know you can't complete it? Place a bet on how unlikely your coworker is to not finish his task! But little did your coworker know you recently subscribed to Cursor Pro, so you place your own bet to counter him! One being motivated to work faster while the other isn't gonna feel annoyed if you can;t get work your work done on time!

*For legal purposes instead of actually betting money you are betting on Belanja Budget.* 

# How it works

## 💻 Client

- Web Framework: [React](https://react.dev)
- Tooling: [Vite](https://vitejs.dev), [Bun](https://bun.sh)

## 🌐 Server

Uses the following tech stack.

- Runtime: [Bun](https://bun.sh)
- Server Framework: [Elysia](https://elysiajs.com)
- DB: [SQlite](https://sqlite.org) 

## FUN TRIVIA!!!

We picked Elysia.js as it's based on a character from a gacha game so in the spirit of gambling we thought it would be funny to reference a framework named after a gacha game character. That and it's type safety and bun support (things that we definitely had in mind)

## 🚀 Usage

### 📦 Installing Dependencies

Run this command from the root directory.

```sh
bun install
```

### 🟣 Starting Backend

To start elysia server, run this command from the **./server** directory.

```sh
bun run dev
```

If this is your first time running the server, you'll need to generate the db file with this command.

```sh
bun run db:push
```

### 🔵 Starting Frontend

To start vite dev server, run this command from the **./client** directory.

```sh
bun run dev
```

And that's all!!!
