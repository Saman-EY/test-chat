import WalletHeader from "./components/WalletHeader";
import Tabs from "./components/Tabs";
import SearchBar from "./components/SearchBar";
import TransactionCard from "./components/TransactionCard";

interface Transaction {
  id: number;
  title: string;
  amount: string;
  date: string;
  time: string;
  type: "up" | "down";
}

function WalletPage() {
  return (
    <section className="flex flex-col">
      <WalletHeader />
      <section className="mt-5 flex flex-col gap-3 p-5">
        <Tabs />
        <SearchBar />

        <WalletList />
      </section>
    </section>
  );
}

export default WalletPage;

const WalletList = () => {
  return transactions.map((item) => <TransactionCard key={item.id} data={item} />);
};

export const transactions: Transaction[] = [
  {
    id: 1,
    title: "انتشار تور",
    amount: "97000000-",
    date: "1403/05/22",
    time: "15:20",
    type: "down",
  },
  {
    id: 2,
    title: "تمدید تور",
    amount: "97000000-",
    date: "1403/05/22",
    time: "15:20",
    type: "down",
  },
  {
    id: 3,
    title: "آپلود تصویر",
    amount: "97000000-",
    date: "1403/05/22",
    time: "15:20",
    type: "down",
  },
  {
    id: 4,
    title: "تکثیر تور",
    amount: "97000000-",
    date: "1403/05/22",
    time: "15:20",
    type: "down",
  },
  {
    id: 5,
    title: "کارت بانکی",
    amount: "97000000+",
    date: "1403/05/22",
    time: "15:20",
    type: "up",
  },
];
