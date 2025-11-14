import UserFeaturesHeader from "../../layout/UserFeaturesHeader";
import NotifCard from "./components/NotifCard";

interface Notif {
  id: number;
  title: string;
  text: string;
  date: string;
  hasBtn: boolean;
}

function NotifPage() {
  return (
    <section className="flex flex-col">
      <UserFeaturesHeader />

      <section className="mt-5 px-5 pb-5 flex flex-col gap-4">
        {notifDatas.map((item: Notif) => (
          <NotifCard key={item.id} data={item} />
        ))}
      </section>
    </section>
  );
}

export default NotifPage;

const notifDatas = [
  {
    id: 1,
    title: "خرید دوربین",
    text: "محمد انتظاری ،  شما دوربین 360 درجه را تهیه کردید ،پس از دریافت دوربین ، میتوانید مشخصات خود را روی نقشه ثبت کنید",
    date: "22:10 1403/05/19",
    hasBtn: false,
  },
  {
    id: 2,
    title: "انتشار تور",
    text: "محمد انتظاری ، تور شما منتشر شد برای استفاده از آن به صفحه تورهای من مراجعه کنید",
    date: "22:10 1403/05/19",
    hasBtn: true,
  },
  {
    id: 3,
    title: "رد تور",
    text: "محمد انتظاری ، تور شما به دلیل ... رد شد ، هزینه آن به کیف پول شما بازگشت داده شد . برای مشاهده تور کلیک کنید",
    date: "22:10 1403/05/19",
    hasBtn: false,
  },
  {
    id: 4,
    title: "پایان اعتبار تور",
    text: "محمد انتظاری ، اعتبار تور شما تمام شد ، برای مشاهده تور  ضربه بزنید ",
    date: "22:10  1403/05/19",
    hasBtn: false,
  },
  {
    id: 5,
    title: "خوش آمدید",
    text: "محمد امین عزیز خوش آمدید ، میتوانید از راهنمای‌اولیه شروع کنید",
    date: "22:10  1403/05/19",
    hasBtn: false,
  },
  {
    id: 6,
    title: "استفاده از لینک شما",
    text: "محمد انتظاری ،  شما دوربین 360 درجه را تهیه کردید ،پس از دریافت دوربین ، میتوانید مشخصات خود را روی نقشه ثبت کنید",
    date: "22:10  1403/05/19",
    hasBtn: false,
  },
];
