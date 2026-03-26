import './framer/styles.css'

import PartnerFramerComponent from './framer/partner'
import CountryLabelFramerComponent from './framer/country-label'
import ProcessCardFramerComponent from './framer/process-card'
import ButtonFramerComponent from './framer/button/button'
import HeaderFramerComponent from './framer/header'
import ButtonFramerComponent from './framer/button'
import FooterFramerComponent from './framer/footer'
import CtaTeaserFramerComponent from './framer/cta-teaser'
import InfoLabelFramerComponent from './framer/info-label'
import PeopleCardFramerComponent from './framer/people-card'
import BadgeFramerComponent from './framer/badge'
import PhoneFramerComponent from './framer/phone'
import AccordionItemFramerComponent from './framer/accordion-item'
import TabletFramerComponent from './framer/tablet'
import BubbleFramerComponent from './framer/bubble'
import ButtonCtaFramerComponent from './framer/button-cta'

export default function App() {
  return (
    <div className='flex flex-col items-center gap-3 bg-[rgb(255,_255,_255)]'>
      <PartnerFramerComponent.Responsive/>
      <CountryLabelFramerComponent.Responsive
        Fr6_BlEYb={"USA"}
      />
      <ProcessCardFramerComponent.Responsive
        J9hizj1yK={"01"}
        Q4ocEEwbu={"Sign Up & Connect"}
        aHLcidYR1={"Connect Accounts"}
        pD9kmGVYL={"Create your account and safely link your bank accounts, credit cards, and financial data. We use top-level encryption to ensure your privacy and security."}
      />
      <ButtonFramerComponent.Responsive
        gVr_yRahC={"Book a demo"}
      />
      <HeaderFramerComponent.Responsive/>
      <ButtonFramerComponent.Responsive
        CWgy5zKJE={"rgb(215, 254, 3)"}
        ChSJRQkkh={"rgb(255, 255, 255)"}
        XG0Di8LwO={"rgb(0, 0, 0)"}
        gFM92v5uz={"Key Benefits"}
        igKTWTZqm={true}
        rq4XU6l3n={"/#benefits"}
        uIjW8kEqB={"rgb(132, 120, 240)"}
        zmGYBfdcq={false}
      />
      <FooterFramerComponent.Responsive/>
      <CtaTeaserFramerComponent.Responsive/>
      <InfoLabelFramerComponent.Responsive
        FVYxWzwPK={"Conversion-Focused Design"}
        eU8otytks={"ShieldCheck"}
        vXQ0mmaqQ={""}
      />
      <PeopleCardFramerComponent.Responsive
        NBkHEeGeZ={"Global real estate strategy"}
        fbn0UQMVT={"Edward Collins"}
      />
      <BadgeFramerComponent.Responsive
        JaCO4PQMA={"Client Stories"}
      />
      <PhoneFramerComponent.Responsive/>
      <AccordionItemFramerComponent.Responsive
        LQap5zF_D={"32px"}
        Lhw7aa9wt={"Is this another AI website builder?"}
        W5PQiQFdK={"32px"}
        x0NtN_QHP={"No. Wix, Squarespace, and Framer are tools YOU run. This is a done-for-you service. You answer questions about your business — we deliver a finished, conversion-optimized website with professional copywriting, SEO, and analytics. Then we keep improving it."}
      />
      <TabletFramerComponent.Responsive/>
      <BubbleFramerComponent.Responsive
        RGFuu9qXW={"UsersThree"}
      />
      <ButtonCtaFramerComponent.Responsive
        o2py3Ah8N={"Start Your Project"}
        wVTPO4X3Z={"Free"}
      />
    </div>
  );
};