import { SolRouterClient } from "solrouter-sdk";

const client = new SolRouterClient({
  apiKey: process.env.SOLROUTER_API_KEY,
});

async function runQuery() {
  const response = await client.query({
    prompt: "Find Solana trading pairs with rising 24h volume",
  });

  console.log(response);
}

runQuery();
