import { redirect } from "next/navigation";
import { requireUser } from "@/lib/dal";
import { getWallets } from "@/lib/wallets";
import CreateWalletForm from "./create-wallet-form";
import WalletRow from "./wallet-row";

export const instant = false;

export default async function WalletPage() {
  await requireUser();

  const result = await getWallets();
  if (!result.ok && result.status === 401) {
    redirect("/login");
  }

  return (
    <div>
      <h1 className="text-2xl font-semibold">Wallets</h1>
      <p className="mt-1 text-sm text-gray-600">
        Places where you money is kept, such as cash or a bank account.
      </p>

      <div className="mt-6">
        <CreateWalletForm />
      </div>

      <div className="mt-6">
        {!result.ok ? (
          <p role="alert" className="text-sm text-red-600">
            {result.message}
          </p>
        ) : result.data.length === 0 ? (
          <p className="text-sm text-gray-600">
            No wallets yet. Create your first one above.
          </p>
        ) : (
          <ul className="space-y-3">
            {result.data.map((wallet) => (
              <WalletRow key={wallet.id} wallet={wallet} />
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
