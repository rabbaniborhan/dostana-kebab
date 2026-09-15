"use client";

import React from "react";
import SubpageHero from "@/components/SubpageHero";
import { useLanguage } from "@/context/LanguageContext";

export default function PrivacyPolicyPage() {
  const { language } = useLanguage();
  const isPl = language === "pl";

  return (
    <div className="bg-[#121212] min-h-screen text-neutral-200 font-lato">
      <SubpageHero
        title={isPl ? "Polityka prywatności" : "Privacy Policy"}
        breadcrumb={isPl ? "Polityka prywatności" : "Privacy Policy"}
        subtitle={
          isPl
            ? "Niniejsza polityka prywatności zawiera informacje o przetwarzaniu danych osobowych zgodnie z art. 13 ust. 1 i 2 RODO."
            : "This privacy policy contains information on the processing of personal data in accordance with Art. 13(1) and (2) of the GDPR."
        }
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-10">
        {/* Section 1 */}
        <div className="bg-[#161616] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4 shadow-xl">
          <h2 className="font-judson font-bold text-2xl text-white">
            {isPl ? "1. Definicje" : "1. Definitions"}
          </h2>
          <div className="text-sm text-neutral-300 leading-relaxed space-y-3">
            {isPl ? (
              <>
                <p><strong className="text-white">Administrator Danych Osobowych (&quot;Administrator&quot;)</strong> - oznacza Partnera (NURUCTG SPÓŁKA Z OGRANICZONĄ ODPOWIEDZIALNOŚCIĄ) określonego w Regulaminie.</p>
                <p><strong className="text-white">Procesor Danych Osobowych (&quot;Procesor&quot;)</strong> - podmiot, który przetwarza dane Klienta w imieniu Administratora na warunkach określonych w art. 28 RODO. Procesorem w rozumieniu niniejszej polityki prywatności jest Restaumatic SA z siedzibą w Zabrzu (41-800) przy ul. Wolności 345, wpisana do Rejestru Przedsiębiorców KRS pod numerem KRS 0001016935, NIP 6482765571.</p>
                <p><strong className="text-white">Serwis</strong> - oprogramowanie stworzone przez Restaumatic SA działające pod markami Skubacz.pl i Restaumatic.com, wykorzystywane przez Partnera, za pośrednictwem którego Klient może zamawiać produkty i usługi.</p>
                <p><strong className="text-white">Aplikacja Mobilna</strong> – aplikacja na telefony komórkowe i inne urządzenia przenośne, stanowiąca kolejną formę Serwisu Online do składania zamówień.</p>
                <p><strong className="text-white">Dane osobowe</strong> - wszelkie informacje o zidentyfikowanej lub możliwej do zidentyfikowania osobie fizycznej, w tym numer IP urządzenia, dane o lokalizacji, identyfikator internetowy oraz informacje gromadzone za pośrednictwem plików cookies.</p>
                <p><strong className="text-white">RODO</strong> - Rozporządzenie Parlamentu Europejskiego i Rady (UE) 2016/679 z dnia 27 kwietnia 2016 r. w sprawie ochrony osób fizycznych w związku z przetwarzaniem danych osobowych.</p>
              </>
            ) : (
              <>
                <p><strong className="text-white">Personal Data Controller (&quot;Controller&quot;)</strong> - means the Partner (NURUCTG SPÓŁKA Z O.O.) specified in the Terms and Conditions.</p>
                <p><strong className="text-white">Personal Data Processor (&quot;Processor&quot;)</strong> - an entity processing Customer data on behalf of the Controller under the terms of Art. 28 GDPR. The Processor under this policy is Restaumatic SA, ul. Wolności 345, 41-800 Zabrze, KRS 0001016935, NIP 6482765571.</p>
                <p><strong className="text-white">Service / Website</strong> - software developed by Restaumatic SA operating under the Skubacz.pl and Restaumatic.com brands, through which the Customer can order products and services.</p>
                <p><strong className="text-white">Mobile Application</strong> – mobile app for smartphones and portable devices, serving as another format of the Online Service for placing orders.</p>
                <p><strong className="text-white">Personal Data</strong> - any information relating to an identified or identifiable natural person, including device IP address, location data, online identifier, and cookies data.</p>
                <p><strong className="text-white">GDPR</strong> - Regulation (EU) 2016/679 of the European Parliament and of the Council of 27 April 2016 on the protection of natural persons with regard to the processing of personal data.</p>
              </>
            )}
          </div>
        </div>

        {/* Section 2 */}
        <div className="bg-[#161616] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4 shadow-xl">
          <h2 className="font-judson font-bold text-2xl text-white">
            {isPl ? "2. Cele, w których przetwarzane są dane osobowe" : "2. Purposes of Personal Data Processing"}
          </h2>
          <p className="text-xs text-[#f26522] font-bold uppercase tracking-wider">
            {isPl 
              ? "W związku z korzystaniem z Serwisu i Aplikacji Mobilnej oraz podstawa prawna przetwarzania danych" 
              : "In connection with the use of the Website and Mobile App & legal basis"}
          </p>
          <div className="text-sm text-neutral-300 leading-relaxed space-y-3">
            <ul className="list-disc pl-6 space-y-2 text-neutral-400">
              {isPl ? (
                <>
                  <li>Realizacja zamówienia złożonego przez formularz w celu zakupu towarów i wykonania umowy (art. 6 ust. 1 lit. b RODO).</li>
                  <li>Obsługa rezerwacji stolików w Serwisie i Aplikacji (art. 6 ust. 1 lit. b RODO).</li>
                  <li>Przetwarzanie płatności online za zamówione produkty (art. 6 ust. 1 lit. b i lit. f RODO).</li>
                  <li>Marketing produktów i usług Partnera oraz Administratora (art. 6 ust. 1 lit. f RODO).</li>
                  <li>Prowadzenie statystyk i analiz aktywności użytkowników (art. 6 ust. 1 lit. f RODO).</li>
                  <li>Ustalenie, dochodzenie lub obrona przed roszczeniami (art. 6 ust. 1 lit. f RODO).</li>
                  <li>Wypełnianie obowiązków prawnych nałożonych na Administratora (np. przepisy podatkowe, ustawa o rachunkowości - art. 6 ust. 1 lit. c RODO).</li>
                </>
              ) : (
                <>
                  <li>Fulfillment of orders submitted via the online checkout form (Art. 6(1)(b) GDPR).</li>
                  <li>Handling table reservations via the Website and Mobile App (Art. 6(1)(b) GDPR).</li>
                  <li>Processing online payments for ordered products (Art. 6(1)(b) and (f) GDPR).</li>
                  <li>Marketing of products and services of the Partner and Controller (Art. 6(1)(f) GDPR).</li>
                  <li>Maintaining statistics and analysis of user activity (Art. 6(1)(f) GDPR).</li>
                  <li>Establishment, exercise, or defense of legal claims (Art. 6(1)(f) GDPR).</li>
                  <li>Compliance with statutory legal obligations (e.g. tax laws, accounting act - Art. 6(1)(c) GDPR).</li>
                </>
              )}
            </ul>
          </div>
        </div>

        {/* Section 2 Details */}
        <div className="bg-[#161616] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4 shadow-xl">
          <h3 className="font-judson font-bold text-xl text-[#f26522]">
            {isPl ? "Ad. 1. Przetwarzanie zamówień składanych przez formularz" : "Re: 1. Processing orders submitted via checkout form"}
          </h3>
          <div className="text-sm text-neutral-300 leading-relaxed space-y-3">
            <p>
              {isPl 
                ? "Administratorem danych przetwarzanych w tym celu jest Partner. Dane są przechowywane przez okres niezbędny do realizacji zamówienia, a następnie do czasu przedawnienia ewentualnych roszczeń lub zgodnie z wymogami przepisów prawa podatkowego."
                : "The Controller of data processed for this purpose is the Partner. Data is retained for the period necessary to complete the order, and subsequently until statutory limitation periods for claims expire or in accordance with tax laws."}
            </p>
          </div>
        </div>

        <div className="bg-[#161616] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4 shadow-xl">
          <h3 className="font-judson font-bold text-xl text-[#f26522]">
            {isPl ? "Ad. 2. Obsługa rezerwacji stolików" : "Re: 2. Table reservation handling"}
          </h3>
          <div className="text-sm text-neutral-300 leading-relaxed space-y-3">
            <p>
              {isPl 
                ? "Podanie danych jest niezbędne do dokonania rezerwacji. Dane są przetwarzane na podstawie art. 6 ust. 1 lit. b RODO i przechowywane do czasu realizacji rezerwacji, a następnie przez 14 dni w celu obsługi ewentualnych reklamacji."
                : "Providing data is necessary to make a booking. Data is processed on the basis of Art. 6(1)(b) GDPR and retained until the reservation is fulfilled, and subsequently for 14 days for complaint handling."}
            </p>
          </div>
        </div>

        <div className="bg-[#161616] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4 shadow-xl">
          <h3 className="font-judson font-bold text-xl text-[#f26522]">
            {isPl ? "Ad. 3. Przetwarzanie płatności online" : "Re: 3. Online payment processing"}
          </h3>
          <div className="text-sm text-neutral-300 leading-relaxed space-y-3">
            <p>
              {isPl 
                ? "Dane klientów korzystających z płatności online są przekazywane operatorom płatności (np. PayPro SA / Przelewy24) w celu realizacji transakcji."
                : "Data of customers using online payments is forwarded to certified payment operators (e.g. PayPro SA / Przelewy24) to execute the transaction."}
            </p>
          </div>
        </div>

        <div className="bg-[#161616] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4 shadow-xl">
          <h3 className="font-judson font-bold text-xl text-[#f26522]">
            {isPl ? "Ad. 4. Marketing produktów i usług" : "Re: 4. Product and service marketing"}
          </h3>
          <div className="text-sm text-neutral-300 leading-relaxed space-y-3">
            <p>
              {isPl 
                ? "Dane mogą być przetwarzane w celach marketingowych (wysyłanie powiadomień SMS/e-mail o promocjach) na podstawie dobrowolnie wyrażonej zgody użytkownika. Zgoda ta może być wycofana w każdym momencie."
                : "Data may be processed for marketing purposes (sending SMS/email notifications regarding offers) based on freely given consent. Consent may be revoked at any time."}
            </p>
          </div>
        </div>

        {/* Section 3 */}
        <div className="bg-[#161616] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4 shadow-xl">
          <h2 className="font-judson font-bold text-2xl text-white">
            {isPl ? "3. Pliki cookies i podobna technologia" : "3. Cookies and Similar Technologies"}
          </h2>
          <div className="text-sm text-neutral-300 leading-relaxed space-y-3">
            <p>
              {isPl 
                ? "Serwis wykorzystuje pliki cookies (małe pliki tekstowe zapisywane na urządzeniu użytkownika) w celu prawidłowego działania strony, zapamiętywania preferencji oraz prowadzenia statystyk odwiedzin. Użytkownik może w każdej chwili zmienić ustawienia dotyczące cookies w swojej przeglądarce."
                : "The Website uses cookies (small text files saved on user devices) to ensure proper website operation, remember preferences, and analyze visit statistics. You can change cookie settings in your browser at any time."}
            </p>
          </div>
        </div>

        {/* Section 4 */}
        <div className="bg-[#161616] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4 shadow-xl">
          <h2 className="font-judson font-bold text-2xl text-white">
            {isPl ? "4. Prawa związane z przetwarzaniem danych osobowych" : "4. Data Subject Rights"}
          </h2>
          <div className="text-sm text-neutral-300 leading-relaxed space-y-3">
            <p>
              {isPl ? "Osobie, której dane dotyczą, przysługują następujące prawa:" : "You have the following rights under data protection laws:"}
            </p>
            <ul className="list-decimal pl-6 space-y-2 text-neutral-400">
              {isPl ? (
                <>
                  <li>Prawo dostępu do swoich danych oraz otrzymania ich kopii.</li>
                  <li>Prawo do sprostowania (poprawiania) danych.</li>
                  <li>Prawo do usunięcia danych (&quot;prawo do bycia zapomnianym&quot;).</li>
                  <li>Prawo do ograniczenia przetwarzania.</li>
                  <li>Prawo do przenoszenia danych.</li>
                  <li>Prawo do sprzeciwu wobec przetwarzania.</li>
                  <li>Prawo do cofnięcia zgody w dowolnym momencie.</li>
                  <li>Prawo do wniesienia skargi do Prezesa Urzędu Ochrony Danych Osobowych (PUODO).</li>
                </>
              ) : (
                <>
                  <li>Right of access to your personal data and to receive a copy.</li>
                  <li>Right to rectification (correction) of inaccurate data.</li>
                  <li>Right to erasure (&quot;right to be forgotten&quot;).</li>
                  <li>Right to restriction of data processing.</li>
                  <li>Right to data portability.</li>
                  <li>Right to object to data processing.</li>
                  <li>Right to withdraw consent at any time.</li>
                  <li>Right to lodge a complaint with the President of the Personal Data Protection Office (PUODO).</li>
                </>
              )}
            </ul>
          </div>
        </div>

        {/* Section 5 */}
        <div className="bg-[#161616] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4 shadow-xl">
          <h2 className="font-judson font-bold text-2xl text-white">
            {isPl ? "5. Zgłaszanie żądań związanych z realizacją praw" : "5. Submitting Requests Regarding Your Rights"}
          </h2>
          <div className="text-sm text-neutral-300 leading-relaxed space-y-3">
            <p>
              {isPl 
                ? "Wnioski dotyczące realizacji praw można zgłaszać bezpośrednio do Administratora na adres e-mail lub pisemnie na adres: Sympatyczna 5b, 20-530 Lublin. Wnioski rozpatrywane są bez zbędnej zwłoki, nie później niż w ciągu miesiąca."
                : "Requests regarding rights exercise can be submitted directly to the Controller via email or in writing to: Sympatyczna 5b, 20-530 Lublin. Requests are processed without undue delay, within one month at the latest."}
            </p>
          </div>
        </div>

        {/* Section 6 */}
        <div className="bg-[#161616] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4 shadow-xl">
          <h2 className="font-judson font-bold text-2xl text-white">
            {isPl ? "6. Transfer danych poza Europejski Obszar Gospodarczy" : "6. Data Transfers Outside the EEA"}
          </h2>
          <div className="text-sm text-neutral-300 leading-relaxed space-y-3">
            <p>
              {isPl 
                ? "Dane osobowe są przekazywane poza EOG (np. do dostawców usług takich jak Google) wyłącznie przy zapewnieniu odpowiedniego poziomu ochrony, w oparciu o standardowe klauzule umowne zatwierdzone przez Komisję Europejską."
                : "Personal data is transferred outside the EEA (e.g. to service providers such as Google) only when ensuring an adequate level of protection, based on standard contractual clauses approved by the European Commission."}
            </p>
          </div>
        </div>

        {/* Section 7 */}
        <div className="bg-[#161616] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4 shadow-xl">
          <h2 className="font-judson font-bold text-2xl text-white">
            {isPl ? "7. Bezpieczeństwo danych osobowych" : "7. Personal Data Security"}
          </h2>
          <div className="text-sm text-neutral-300 leading-relaxed space-y-3">
            <p>
              {isPl 
                ? "Administrator i Procesor stosują nowoczesne środki techniczne i organizacyjne mające na celu ochronę danych osobowych przed utratą, nieuprawnionym dostępem czy modyfikacją."
                : "The Controller and Processor employ modern technical and organizational measures to safeguard personal data against loss, unauthorized access, or alteration."}
            </p>
          </div>
        </div>

        {/* Section 8 */}
        <div className="bg-[#161616] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4 shadow-xl">
          <h2 className="font-judson font-bold text-2xl text-white">
            {isPl ? "8. Zmiany w Polityce Prywatności" : "8. Amendments to Privacy Policy"}
          </h2>
          <div className="text-sm text-neutral-300 leading-relaxed space-y-3">
            <p>
              {isPl 
                ? "Polityka Prywatności jest na bieżąco weryfikowana i aktualizowana. Aktualna wersja obowiązuje od dnia 18 czerwca 2026 r."
                : "The Privacy Policy is regularly reviewed and updated. The current version is effective from June 18, 2026."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
