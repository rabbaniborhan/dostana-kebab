"use client";

import React from "react";
import SubpageHero from "@/components/SubpageHero";
import { useLanguage } from "@/context/LanguageContext";

export default function TermsPage() {
  const { language } = useLanguage();
  const isPl = language === "pl";

  return (
    <div className="bg-[#121212] min-h-screen text-neutral-200 font-lato">
      <SubpageHero
        title={isPl ? "Regulamin" : "Terms & Conditions"}
        breadcrumb={isPl ? "Regulamin" : "Terms & Conditions"}
        subtitle={isPl ? "REGULAMIN SERWISU dostanakebab.com" : "TERMS AND CONDITIONS OF dostanakebab.com"}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-10">
        {/* Section 1 */}
        <div className="bg-[#161616] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4 shadow-xl">
          <h2 className="font-judson font-bold text-2xl text-white">
            {isPl ? "I. Postanowienia ogólne" : "I. General Provisions"}
          </h2>
          <div className="text-sm text-neutral-300 leading-relaxed space-y-3">
            {isPl ? (
              <>
                <p>Niniejszy Regulamin wchodzi w życie z dniem 1 czerwca 2025 r. i reguluje wzajemne prawa i obowiązki Partnera, Klienta, Użytkownika oraz Procesora. W szczególności Regulamin reguluje korzystanie ze sklepu internetowego prowadzonego przez Partnera, w tym zasady składania i realizacji zamówień na produkty i usługi oferowane przez Partnera.</p>
                <p>Regulamin został sporządzony w szczególności na podstawie ustawy o prawach konsumenta, ustawy o świadczeniu usług drogą elektroniczną, a także na podstawie Rozporządzenia Parlamentu Europejskiego i Rady (UE) 2016/679 z dnia 27 kwietnia 2016 r. w sprawie ochrony osób fizycznych w związku z przetwarzaniem danych osobowych i w sprawie swobodnego przepływu takich danych oraz uchylenia dyrektywy 95/46/WE (dalej „RODO”), przy uwzględnieniu obowiązujących przepisów o ochronie danych osobowych.</p>
                <p>Z Partnerem można skontaktować się pod adresem e-mail lub telefonicznie: 729 202 173 w godzinach pracy Partnera podanych na stronie internetowej. Sklep internetowy jest prowadzony i administrowany przez Partnera (również w zakresie danych osobowych).</p>
                <p>Niniejszy Regulamin udostępniany jest nieodpłatnie przed złożeniem zamówienia w sklepie internetowym prowadzonym przez Partnera w formie umożliwiającej jego przechowywanie i odtwarzanie w zwykłym toku czynności.</p>
                <p>Sklep internetowy prowadzony przez Partnera przeznaczony jest dla osób pełnoletnich posiadających pełną zdolność do czynności prawnych.</p>
                <p>Sprzedaż za pośrednictwem Sklepu Internetowego prowadzona jest na terytorium Rzeczypospolitej Polskiej.</p>
                <p>Informacje zawarte i wyświetlane przez System Informatyczny nie stanowią oferty w rozumieniu Kodeksu Cywilnego. Składając zamówienie za pośrednictwem Systemu Informatycznego, Kupujący/Użytkownik składa ofertę zakupu określonego produktu na warunkach określonych w opisie produktu.</p>
                <p>Użytkownikowi i Klientowi zabrania się korzystania z Systemu IT w sposób sprzeczny z prawem, dobrymi obyczajami lub naruszający uzasadnione interesy Partnera lub Procesora. W szczególności Klient i Użytkownik nie będą podejmować żadnych działań, które mogłyby narazić Partnera lub Procesora na jakiekolwiek szkody majątkowe lub wizerunkowe.</p>
                <p>Użytkownik i Klient nie mogą umieszczać w Systemie IT treści o charakterze bezprawnym.</p>
                <p>Z chwilą złożenia Zamówienia Użytkownik staje się Klientem.</p>
                <p>W przypadku dodania Opłaty Serwisowej, Klient jest informowany, że Opłata Serwisowa stanowi wynagrodzenie należne Procesorowi i nie stanowi części ceny towarów oferowanych przez Partnera.</p>
                <p>Klient oświadcza, że dane podane w formularzu zamówienia, w szczególności adres oraz adres e-mail, są dokładne, prawidłowe i kompletne. W przypadku podania nieprawdziwych danych lub danych nienależących do Klienta, Partner może powiadomić Procesora, który może niezwłocznie anulować zamówienie Klienta i, niezależnie od działań Partnera, jest uprawniony do powiadomienia odpowiednich organów państwowych.</p>
                <p>Partner i Procesor nie ponoszą odpowiedzialności za prawidłowość i zgodność z prawem działań oraz danych wykorzystywanych i udostępnianych przez Użytkowników i Klientów. W szczególności Partner i Procesor nie ponoszą odpowiedzialności za ważność, bezprawność lub konsekwencje korzystania z danych podanych przez Użytkowników i Klientów, pod warunkiem, że Partner i Procesor nie wiedzieli o bezprawnym charakterze korzystania z danych Klienta. Ani Partner, ani Procesor nie weryfikują ani nie badają autentyczności danych używanych i udostępnianych przez Użytkowników i Klientów.</p>
                <p>Partner, Użytkownik, Klient i Procesor zobowiązują się do przestrzegania wszystkich postanowień Regulaminu. Zgoda na niniejszy Regulamin stanowi pełną akceptację Regulaminu bez konieczności zawierania odrębnej umowy.</p>
                <p>Partner prowadzi sprzedaż detaliczną drogą elektroniczną przez Internet. Zamówienia przyjmowane są za pośrednictwem strony internetowej, a także telefonicznie i e-mailem. Złożenie zamówienia telefonicznie lub e-mailem oznacza akceptację niniejszego Regulaminu.</p>
                <p>Korzystanie ze Sklepu Internetowego jest możliwe pod warunkiem spełnienia przez system teleinformatyczny Kupującego/Użytkownika wymagań technicznych określonych w niniejszym Regulaminie.</p>
                <p>Partner oświadcza, że nie jest w stanie zagwarantować, iż opinie o towarach lub usługach publikowane na stronie Sklepu Internetowego pochodzą wyłącznie od konsumentów, którzy faktycznie zakupili dany towar lub skorzystali z usługi.</p>
                <p>Partner oświadcza, że nie stosuje algorytmu dostosowującego ceny na podstawie zautomatyzowanego podejmowania decyzji.</p>
              </>
            ) : (
              <>
                <p>These Terms and Conditions come into force on June 1, 2025, and regulate the mutual rights and obligations of the Partner, Customer, User, and Processor. In particular, these Terms govern the use of the online store operated by the Partner, including the rules for placing and fulfilling orders for products and services offered by the Partner.</p>
                <p>These Terms have been prepared in accordance with consumer protection acts, the Act on Providing Services by Electronic Means, and Regulation (EU) 2016/679 of the European Parliament and of the Council of 27 April 2016 (GDPR), taking into account applicable personal data protection laws.</p>
                <p>You can contact the Partner via email or phone: +48 729 202 173 during the Partner's business hours indicated on the website. The online store is operated and administered by the Partner (including in the scope of personal data processing).</p>
                <p>These Terms and Conditions are made available free of charge prior to placing an order in the online store operated by the Partner in a format that allows storing and reproducing them in the ordinary course of business.</p>
                <p>The online store operated by the Partner is intended for adults with full legal capacity.</p>
                <p>Sales via the Online Store are conducted within the territory of the Republic of Poland.</p>
                <p>Information contained and displayed by the IT System does not constitute an offer within the meaning of the Polish Civil Code. By placing an order via the IT System, the Buyer/User submits an offer to purchase a specified product under the conditions set out in the product description.</p>
                <p>Users and Customers are prohibited from using the IT System in a manner contrary to the law, decency, or infringing the legitimate interests of the Partner or Processor. In particular, Customers and Users will not take any actions that could expose the Partner or Processor to any property or reputational damage.</p>
                <p>Users and Customers may not upload unlawful content to the IT System.</p>
                <p>Upon placing an Order, the User becomes a Customer.</p>
                <p>Where a Service Fee is added, the Customer is informed that the Service Fee constitutes remuneration due to the Processor and does not form part of the price of goods offered by the Partner.</p>
                <p>The Customer declares that the information provided in the order form, in particular the address and email address, is accurate, correct, and complete. If false information is provided, the Partner may notify the Processor, who may immediately cancel the order and report the matter to appropriate authorities.</p>
                <p>The Partner and Processor are not responsible for the accuracy and legality of data provided by Users and Customers, provided that the Partner and Processor had no knowledge of any unlawful use of Customer data.</p>
                <p>The Partner, User, Customer, and Processor agree to comply with all provisions of these Terms and Conditions.</p>
                <p>The Partner conducts electronic retail sales over the Internet. Orders are accepted via the website, as well as by phone and email.</p>
                <p>The Partner declares that it does not use an algorithm that adjusts prices based on automated decision-making.</p>
              </>
            )}
          </div>
        </div>

        {/* Section 2 */}
        <div className="bg-[#161616] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4 shadow-xl">
          <h2 className="font-judson font-bold text-2xl text-white">
            {isPl ? "II. Definicje" : "II. Definitions"}
          </h2>
          <div className="text-sm text-neutral-300 leading-relaxed space-y-3">
            {isPl ? (
              <>
                <p>Stronami umów o świadczenie usług drogą elektroniczną są: Partner oraz Klient realizujący zamówienie.</p>
                <p><strong className="text-white">Partner</strong> - NURUCTG SPÓŁKA Z OGRANICZONĄ ODPOWIEDZIALNOŚCIĄ, UL. HOŻA 86/410, 00-682 WARSZAWA, PL, NIP: 7010848184, KRS: 0000750424, SĄD REJONOWY DLA M.ST. WARSZAWY W WARSZAWIE, XII WYDZIAŁ GOSPODARCZY KRAJOWEGO REJESTRU SĄDOWEGO będący przedsiębiorcą. W imieniu i na rzecz Partnera, Procesorem jest Restaumatic SA z siedzibą w Zabrzu (41-800) przy ul. Wolności 345, KRS 0001016935, NIP 6482765571, REGON 242895699.</p>
                <p><strong className="text-white">Klient</strong> - osoba fizyczna (w tym Konsument), która ukończyła co najmniej 18 lat i posiada pełną zdolność do czynności prawnych, osoba prawna lub jednostka organizacyjna posiadająca zdolność prawną.</p>
                <p><strong className="text-white">Konsument</strong> – osoba fizyczna dokonująca czynności prawnej niezwiązanej bezpośrednio z jej działalnością gospodarczą lub zawodową w rozumieniu Kodeksu Cywilnego.</p>
                <p><strong className="text-white">Przedsiębiorca</strong> - Klient niebędący Konsumentem.</p>
                <p><strong className="text-white">Użytkownik</strong> – osoba fizyczna posiadająca co najmniej ograniczoną zdolność do czynności prawnych, osoba prawna lub jednostka organizacyjna korzystająca z Systemu IT.</p>
                <p><strong className="text-white">Procesor</strong> - Restaumatic SA z siedzibą w Zabrzu (41-800) przy ul. Wolności 345, KRS 0001016935, NIP 6482765571, REGON 242895699, dostawca Systemu IT pod nazwą Skubacz.pl i/lub Restaumatic.com.</p>
                <p><strong className="text-white">System IT</strong> - oprogramowanie wykorzystywane przez Partnera, za pośrednictwem którego Klient może zamawiać produkty i usługi oferowane przez Partnera.</p>
                <p><strong className="text-white">Zamówienie</strong> - czynność prawna dokonywana za pośrednictwem Systemu IT, podczas której Klient wyraża wolę zakupu zamówionych produktów i usług.</p>
                <p><strong className="text-white">Opłata Serwisowa</strong> - dodatkowa opłata naliczana Klientowi przy składaniu Zamówienia za pośrednictwem Systemu IT, stanowiąca wynagrodzenie należne Procesorowi.</p>
                <p><strong className="text-white">Administrator Danych Osobowych</strong> - Partner: NURUCTG SPÓŁKA Z OGRANICZONĄ ODPOWIEDZIALNOŚCIĄ, UL. HOŻA 86/410, 00-682 WARSZAWA, PL, NIP: 7010848184, KRS: 0000750424.</p>
              </>
            ) : (
              <>
                <p>The parties to the agreements for providing electronic services are: the Partner and the Customer placing an order.</p>
                <p><strong className="text-white">Partner</strong> - NURUCTG SP. Z O.O., HOŻA 86/410, 00-682 WARSAW, PL, NIP: 7010848184, KRS: 0000750424, being a registered enterprise. On behalf of the Partner, the Processor is Restaumatic SA with its registered office in Zabrze (41-800), ul. Wolności 345, KRS 0001016935, NIP 6482765571, REGON 242895699.</p>
                <p><strong className="text-white">Customer</strong> - a natural person (including a Consumer) who is at least 18 years old and has full legal capacity, a legal person or an organizational unit with legal capacity.</p>
                <p><strong className="text-white">Consumer</strong> – a natural person performing a legal act not directly related to their business or professional activity.</p>
                <p><strong className="text-white">Entrepreneur</strong> - a Customer who is not a Consumer.</p>
                <p><strong className="text-white">User</strong> – a natural person, legal person or organizational unit using the IT System.</p>
                <p><strong className="text-white">Processor</strong> - Restaumatic SA with its registered office in Zabrze (41-800), ul. Wolności 345, KRS 0001016935, provider of the IT System known as Skubacz.pl / Restaumatic.com.</p>
                <p><strong className="text-white">IT System</strong> - software used by the Partner through which the Customer can order products and services offered by the Partner.</p>
                <p><strong className="text-white">Order</strong> - a legal transaction performed through the IT System whereby the Customer expresses intent to purchase ordered products and services.</p>
                <p><strong className="text-white">Service Fee</strong> - an additional fee charged to the Customer when placing an Order via the IT System, representing remuneration due to the Processor.</p>
                <p><strong className="text-white">Data Controller</strong> - Partner: NURUCTG SPÓŁKA Z O.O., UL. HOŻA 86/410, 00-682 WARSAW, PL, NIP: 7010848184, KRS: 0000750424.</p>
              </>
            )}
          </div>
        </div>

        {/* Section 3 */}
        <div className="bg-[#161616] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4 shadow-xl">
          <h2 className="font-judson font-bold text-2xl text-white">
            {isPl ? "III. Składanie i realizacja zamówień" : "III. Placing and Fulfilling Orders"}
          </h2>
          <div className="text-sm text-neutral-300 leading-relaxed space-y-3">
            {isPl ? (
              <>
                <p>Warunkiem korzystania z usług Systemu IT jest zapoznanie się i akceptacja niniejszego Regulaminu.</p>
                <p>Składając zamówienie, Klient zobowiązuje się do podania prawdziwych i pełnych danych wymaganych przez System IT oraz przyjmuje do wiadomości, że składa Zamówienie z obowiązkiem zapłaty.</p>
                <p>W przypadku dodania Opłaty Serwisowej, Klient zawiera: a) umowę sprzedaży towarów i/lub usług z Partnerem, b) odrębną umowę o świadczenie usług drogą elektroniczną z Procesorem w zakresie udostępnienia Systemu IT.</p>
                <p>Klient może składać Zamówienia w dniach i godzinach określonych przez Partnera za pośrednictwem Systemu IT.</p>
                <p>Partner zastrzega sobie prawo do telefonicznego lub mailowego potwierdzenia zamówienia oraz prawidłowości danych.</p>
              </>
            ) : (
              <>
                <p>A prerequisite for using the IT System services is reading and accepting these Terms and Conditions.</p>
                <p>By placing an order, the Customer undertakes to provide true and complete data and acknowledges that placing an Order entails an obligation to pay.</p>
                <p>When a Service Fee is added, the Customer concludes: a) a sales contract for goods/services with the Partner, b) a separate agreement for electronic services with the Processor for providing the IT System.</p>
                <p>Customers can place Orders during the days and hours specified by the Partner via the IT System.</p>
                <p>The Partner reserves the right to confirm the order and verify customer data by phone or email.</p>
              </>
            )}
          </div>
        </div>

        {/* Section 4 */}
        <div className="bg-[#161616] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4 shadow-xl">
          <h2 className="font-judson font-bold text-2xl text-white">
            {isPl ? "IV. Wymagania techniczne" : "IV. Technical Requirements"}
          </h2>
          <div className="text-sm text-neutral-300 leading-relaxed space-y-3">
            {isPl ? (
              <>
                <p>W celu korzystania z Usługi, Użytkownik i/lub Klient musi posiadać urządzenie końcowe (telefon, komputer, tablet) z dostępem do Internetu.</p>
                <p>Szczegółowe informacje dotyczące polityki prywatności, w szczególności stosowania plików cookies, zawarte są w Polityce Prywatności dostępnej pod adresem: <a href="/privacy-policy" className="text-[#f26522] hover:underline">https://www.dostanakebab.com/privacy-policy</a></p>
                <p>Warunkiem technicznym korzystania z Systemu jest posiadanie przeglądarki internetowej (np. Chrome, Firefox, Safari, Edge, Opera) w najnowszej wersji.</p>
              </>
            ) : (
              <>
                <p>In order to use the Service, the User and/or Customer must have an end device (phone, computer, tablet) with Internet access.</p>
                <p>Detailed information on privacy policy and cookies is available at: <a href="/privacy-policy" className="text-[#f26522] hover:underline">https://www.dostanakebab.com/privacy-policy</a></p>
                <p>The technical requirement for using the System is an up-to-date web browser (e.g. Chrome, Firefox, Safari, Edge, Opera).</p>
              </>
            )}
          </div>
        </div>

        {/* Section 5 */}
        <div className="bg-[#161616] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4 shadow-xl">
          <h2 className="font-judson font-bold text-2xl text-white">
            {isPl ? "V. Dodatkowe informacje dotyczące zamówień online" : "V. Additional Online Order Information"}
          </h2>
          <div className="text-sm text-neutral-300 leading-relaxed space-y-3">
            {isPl ? (
              <>
                <p>Umowę między Klientem a Partnerem uważa się za zawartą dopiero w momencie potwierdzenia przez Partnera przyjęcia Zamówienia do realizacji, ze wskazaniem przewidywanego czasu dostawy lub odbioru.</p>
                <p>Partner oraz Procesor mają prawo anulować potwierdzone Zamówienie w przypadku: a) naruszenia zasad Regulaminu; b) awarii lub ograniczeń technicznych/organizacyjnych; c) braku odpowiednich towarów lub składników; d) uzasadnionych wątpliwości co do prawdziwości danych Klienta.</p>
                <p>Określony czas realizacji zamówienia należy traktować jako planowany, a jego przekroczenie do 80% nie stanowi podstawy do reklamacji.</p>
              </>
            ) : (
              <>
                <p>The contract between the Customer and the Partner is deemed concluded only upon confirmation of order acceptance by the Partner, indicating estimated delivery or pickup time.</p>
                <p>The Partner and Processor have the right to cancel a confirmed Order in the event of: a) violation of the Terms; b) technical or operational failures; c) shortage of ingredients; d) reasonable doubts regarding customer data accuracy.</p>
                <p>The stated order fulfillment time is an estimate and an overrun of up to 80% does not constitute grounds for complaint.</p>
              </>
            )}
          </div>
        </div>

        {/* Section 6 */}
        <div className="bg-[#161616] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4 shadow-xl">
          <h2 className="font-judson font-bold text-2xl text-white">
            {isPl ? "VI. Metody płatności" : "VI. Payment Methods"}
          </h2>
          <div className="text-sm text-neutral-300 leading-relaxed space-y-3">
            {isPl ? (
              <>
                <p>Klient wybiera jedną z dostępnych metod płatności: gotówka, karta płatnicza (przez terminal u kuriera/w lokalu) lub płatność online. Ceny produktów nie zawierają kosztów dostawy, które są wskazywane w koszyku przed złożeniem zamówienia.</p>
                <p>Do wartości Zamówienia może zostać doliczona Opłata Serwisowa na rzecz Procesora. Informacja o opłacie jest zawsze widoczna w koszyku.</p>
                <p>W przypadku płatności online, Partner przystępuje do realizacji zamówienia po potwierdzeniu otrzymania środków przez operatora płatności.</p>
              </>
            ) : (
              <>
                <p>The Customer selects one of the available payment methods: cash, payment card (via terminal on delivery or at venue), or online payment. Product prices do not include delivery fees, which are displayed in the cart prior to placing an order.</p>
                <p>A Service Fee payable to the Processor may be added to the Order value, clearly indicated in the checkout cart.</p>
                <p>In the case of online payments, the Partner begins fulfilling the order after payment confirmation from the payment operator.</p>
              </>
            )}
          </div>
        </div>

        {/* Section 7 */}
        <div className="bg-[#161616] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4 shadow-xl">
          <h2 className="font-judson font-bold text-2xl text-white">
            {isPl ? "VII. Dostawa" : "VII. Delivery"}
          </h2>
          <div className="text-sm text-neutral-300 leading-relaxed space-y-3">
            {isPl ? (
              <>
                <p>Partner nie ponosi odpowiedzialności za opóźnienia w dostawie wynikające z przyczyn leżących po stronie Klienta (np. podanie błędnego adresu, nieobecność).</p>
                <p>W przypadku nieodebrania zamówienia z winy Klienta, Partner zastrzega sobie prawo do obciążenia go kosztami dostawy i przygotowania zamówienia.</p>
                <p>Ryzyko przypadkowej utraty lub uszkodzenia towaru przechodzi na Konsumenta z chwilą odbioru Zamówienia.</p>
              </>
            ) : (
              <>
                <p>The Partner is not responsible for delivery delays resulting from reasons attributable to the Customer (e.g. incorrect address, absence).</p>
                <p>In the event of failure to receive the order due to the Customer's fault, the Partner reserves the right to charge delivery and food preparation costs.</p>
                <p>The risk of accidental loss or damage to goods passes to the Consumer upon receipt of the Order.</p>
              </>
            )}
          </div>
        </div>

        {/* Section 8 */}
        <div className="bg-[#161616] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4 shadow-xl">
          <h2 className="font-judson font-bold text-2xl text-white">
            {isPl ? "VIII. Prawo odstąpienia od umowy" : "VIII. Right of Withdrawal"}
          </h2>
          <p className="text-xs text-[#f26522] font-bold uppercase tracking-wider">
            {isPl ? "Dotyczy konsumentów" : "Applies to consumers"}
          </p>
          <div className="text-sm text-neutral-300 leading-relaxed space-y-3">
            {isPl ? (
              <>
                <p>Konsument ma prawo odstąpić od umowy w terminie 14 dni bez podania przyczyny, z zastrzeżeniem wyjątków ustawowych.</p>
                <p>Prawo odstąpienia nie przysługuje w przypadku umów, w których przedmiotem świadczenia są produkty ulegające szybkiemu zepsuciu lub mające krótki termin przydatności do użycia (w tym posiłki przygotowywane na zamówienie).</p>
              </>
            ) : (
              <>
                <p>The Consumer has the right to withdraw from the contract within 14 days without giving any reason, subject to statutory exceptions.</p>
                <p>The right of withdrawal does not apply to contracts for the supply of perishable goods or goods with a short shelf life (including freshly prepared food meals made to order).</p>
              </>
            )}
          </div>
        </div>

        {/* Section 9 */}
        <div className="bg-[#161616] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4 shadow-xl">
          <h2 className="font-judson font-bold text-2xl text-white">
            {isPl ? "IX. Własność intelektualna i licencje" : "IX. Intellectual Property and Licenses"}
          </h2>
          <div className="text-sm text-neutral-300 leading-relaxed space-y-3">
            {isPl ? (
              <p>Wygląd Systemu IT, jego treść oraz kod źródłowy są chronione polskim i międzynarodowym prawem autorskim. Kopiowanie i rozpowszechnianie jakichkolwiek elementów bez pisemnej zgody właściciela jest zabronione.</p>
            ) : (
              <p>The visual design of the IT System, its content, and source code are protected by Polish and international copyright laws. Copying and distribution of any elements without prior written consent is prohibited.</p>
            )}
          </div>
        </div>

        {/* Section 10 */}
        <div className="bg-[#161616] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4 shadow-xl">
          <h2 className="font-judson font-bold text-2xl text-white">
            {isPl ? "X. Niezgodność towaru z umową — Reklamacje" : "X. Complaints and Conformity of Goods"}
          </h2>
          <div className="text-sm text-neutral-300 leading-relaxed space-y-3">
            {isPl ? (
              <>
                <p>Partner dostarcza towary zgodne z umową. Reklamacje dotyczące Zamówień, Oferty lub Dostawy należy zgłaszać bezpośrednio do Partnera drogą mailową lub pisemnie na adres wskazany w dziale I.</p>
                <p>Partner rozpatruje reklamacje niezwłocznie, nie później niż w ciągu 14 dni od ich otrzymania.</p>
                <p>Reklamacje dotyczące samej Opłaty Serwisowej należy kierować bezpośrednio do Procesora na adres: contact@restaumatic.com.</p>
              </>
            ) : (
              <>
                <p>The Partner delivers goods in conformity with the contract. Complaints regarding Orders, Offer, or Delivery should be submitted directly to the Partner by email or in writing to the address in Section I.</p>
                <p>The Partner considers complaints promptly, no later than 14 days from their receipt.</p>
                <p>Complaints concerning the Service Fee should be directed to the Processor at: contact@restaumatic.com.</p>
              </>
            )}
          </div>
        </div>

        {/* Section 11 */}
        <div className="bg-[#161616] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4 shadow-xl">
          <h2 className="font-judson font-bold text-2xl text-white">
            {isPl ? "XI. Dodawanie opinii / komentarzy" : "XI. Reviews and Comments"}
          </h2>
          <div className="text-sm text-neutral-300 leading-relaxed space-y-3">
            {isPl ? (
              <p>Partner umożliwia Klientom ocenę realizacji umowy poprzez wystawianie opinii. Opinie są publicznie widoczne wraz z imieniem Klienta podanym przy zamówieniu. Dodanie opinii oznacza zgodę na jej upublicznienie.</p>
            ) : (
              <p>The Partner allows Customers to rate orders by submitting reviews. Reviews are publicly visible together with the Customer's name provided when ordering. Submitting a review constitutes consent to its publication.</p>
            )}
          </div>
        </div>

        {/* Section 12 */}
        <div className="bg-[#161616] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4 shadow-xl">
          <h2 className="font-judson font-bold text-2xl text-white">
            {isPl ? "XII. Ochrona danych osobowych" : "XII. Personal Data Protection"}
          </h2>
          <div className="text-sm text-neutral-300 leading-relaxed space-y-3">
            {isPl ? (
              <p>Administratorem danych osobowych Klientów jest Partner. Szczegółowe zasady przetwarzania danych określa Polityka Prywatności dostępna na stronie internetowej.</p>
            ) : (
              <p>The Controller of Customer personal data is the Partner. Detailed rules of data processing are set out in the Privacy Policy available on the website.</p>
            )}
          </div>
        </div>

        {/* Section 13 */}
        <div className="bg-[#161616] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4 shadow-xl">
          <h2 className="font-judson font-bold text-2xl text-white">
            {isPl ? "XIII. Opis zagrożeń" : "XIII. Description of Online Risks"}
          </h2>
          <div className="text-sm text-neutral-300 leading-relaxed space-y-3">
            {isPl ? (
              <p>Zgodnie z ustawą o świadczeniu usług drogą elektroniczną, informujemy o potencjalnych zagrożeniach związanych z korzystaniem z usług online, takich jak złośliwe oprogramowanie (malware), spam, próby wyłudzenia danych (phishing) czy nieautoryzowany podsłuch transmisji danych. Zalecamy stosowanie programów antywirusowych i bezpiecznych połączeń.</p>
            ) : (
              <p>In accordance with regulations on electronic services, we inform you of potential risks associated with using online services, such as malware, spam, phishing, or unauthorized eavesdropping. We recommend using antivirus software and secure network connections.</p>
            )}
          </div>
        </div>

        {/* Section 14 */}
        <div className="bg-[#161616] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4 shadow-xl">
          <h2 className="font-judson font-bold text-2xl text-white">
            {isPl ? "XIV. Postanowienia końcowe" : "XIV. Final Provisions"}
          </h2>
          <div className="text-sm text-neutral-300 leading-relaxed space-y-3">
            {isPl ? (
              <>
                <p>W sprawach nieuregulowanych Regulaminem zastosowanie mają przepisy powszechnie obowiązującego prawa polskiego.</p>
                <p>Partner zastrzega sobie prawo do wprowadzania zmian w Regulaminie. Zmiany wchodzą w życie w terminie 7 dni od ich publikacji na stronie.</p>
                <p className="text-white font-bold">Stan na dzień: 29.08.2026 r.</p>
              </>
            ) : (
              <>
                <p>In matters not covered by these Terms, the provisions of Polish law shall apply.</p>
                <p>The Partner reserves the right to introduce amendments to these Terms. Amendments shall take effect within 7 days from their publication on the site.</p>
                <p className="text-white font-bold">As of: August 29, 2026</p>
              </>
            )}
          </div>
        </div>

        {/* Attachments */}
        <div className="bg-[#161616] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl">
          <h2 className="font-judson font-bold text-2xl text-white">
            {isPl ? "Załączniki" : "Attachments"}
          </h2>
          <div className="space-y-3 border-b border-white/10 pb-6">
            <h3 className="font-judson font-bold text-xl text-[#f26522]">
              {isPl ? "ZAŁĄCZNIK Nr 1 — Pouczenie o prawie odstąpienia od umowy" : "ATTACHMENT No. 1 — Instructions on the Right of Withdrawal"}
            </h3>
            <div className="text-sm text-neutral-300 leading-relaxed space-y-3">
              <p>
                {isPl 
                  ? "Konsument ma prawo odstąpić od umowy w terminie 14 dni bez podania przyczyny. W przypadku odstąpienia zwracane są wszystkie otrzymane płatności."
                  : "The Consumer has the right to withdraw from the contract within 14 days without giving any reason. In the event of withdrawal, all received payments are refunded."}
              </p>
              <p className="text-white font-bold">
                {isPl 
                  ? "UWAGA! Prawo odstąpienia nie przysługuje w przypadku umów na dostawę towarów szybko psujących się (ciepłe jedzenie)."
                  : "NOTE! The right of withdrawal does not apply to contracts for the delivery of perishable goods (hot meals prepared to order)."}
              </p>
            </div>
          </div>
          <div className="space-y-3 border-b border-white/10 pb-6">
            <h3 className="font-judson font-bold text-xl text-[#f26522]">
              {isPl ? "ZAŁĄCZNIK Nr 2 — Wzór formularza odstąpienia od umowy i zwrotu towaru" : "ATTACHMENT No. 2 — Model Withdrawal & Return Form"}
            </h3>
            <div className="text-sm text-neutral-300 leading-relaxed space-y-3">
              <p>
                {isPl 
                  ? "Imię i nazwisko Klienta, adres, data odbioru towaru, numer paragonu/faktury oraz czytelny podpis."
                  : "Customer's full name, address, date of receipt of goods, receipt/invoice number, and signature."}
              </p>
            </div>
          </div>
          <div className="space-y-3">
            <h3 className="font-judson font-bold text-xl text-[#f26522]">
              {isPl ? "Regulacje dotyczące aktu o usługach cyfrowych (DSA)" : "Digital Services Act (DSA) Regulations"}
            </h3>
            <div className="text-sm text-neutral-300 leading-relaxed space-y-3">
              <p>
                {isPl 
                  ? "Zasady zgłaszania nielegalnych treści w serwisie oraz moderacji opinii zgodnie z unijnym rozporządzeniem DSA."
                  : "Rules for reporting illegal content and review moderation in accordance with EU Digital Services Act (DSA)."}
              </p>
            </div>
          </div>
        </div>

        <div className="text-center text-xs text-neutral-500">
          <a
            href="https://d2sv10hdj8sfwn.cloudfront.net/pendolino/license.html"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#f26522] transition-colors"
          >
            {isPl ? "Licencje" : "Licenses"}
          </a>
        </div>
      </div>
    </div>
  );
}
