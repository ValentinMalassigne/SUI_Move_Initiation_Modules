import { Transaction } from "@mysten/sui/transactions";

export const createHero = (packageId: string, name: string, imageUrl: string, power: string, destination: string) => {
  const tx = new Transaction();
  
  // TODO: Add moveCall to create a hero
  // Function: `${packageId}::hero::create_hero`
  // Arguments: name (string), imageUrl (string), power (u64)
  // Convert power to integer (u64 requires whole numbers)
  const powerValue = Math.round(parseFloat(power));
  
  const res = tx.moveCall({
    target: `${packageId}::hero::create_hero`,
    arguments: [
      tx.pure.string(name),
      tx.pure.string(imageUrl),
      tx.pure.u64(powerValue),
      tx.object.clock,
    ],
  });
  // Hints:
  // - Use tx.pure.string() for string arguments
  // - Use tx.pure.u64() for number arguments

  // utiliser sa propre adresse

  tx.transferObjects([res], tx.pure.address(destination));
  
  return tx;
};
