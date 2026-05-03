// App entry — wires Tweaks + DesignCanvas with all artboards.

const ROOT_TWEAKS = /*EDITMODE-BEGIN*/{
  "palette": "oxblood",
  "typePairing": "editorial",
  "density": "default"
}/*EDITMODE-END*/;

function App() {
  const [tweaks, setTweak] = useTweaks(ROOT_TWEAKS);

  // Apply palette + type to canvas root via class
  const wrapClass = [
    `pal-${tweaks.palette}`,
    `type-${tweaks.typePairing}`,
    `density-${tweaks.density}`,
  ].join(' ');

  return (
    <div className={wrapClass}>
      <DesignCanvas>
        <DCSection id="home" title="Homepage" subtitle="Three directions — pick a hero, the rest follow.">
          <DCArtboard id="home-a" label="A · Editorial poster" width={1440} height={1480}><HomeA /></DCArtboard>
          <DCArtboard id="home-b" label="B · Departure board" width={1440} height={1480}><HomeB /></DCArtboard>
          <DCArtboard id="home-c" label="C · Ticket stub" width={1440} height={1480}><HomeC /></DCArtboard>
          <DCArtboard id="home-m" label="Mobile · canonical" width={390} height={780}><HomeMobile /></DCArtboard>
        </DCSection>

        <DCSection id="booking" title="Booking flow" subtitle="Search → seat → checkout → confirmation.">
          <DCArtboard id="results" label="Search results" width={1440} height={920}><SearchResults /></DCArtboard>
          <DCArtboard id="seat" label="Choose seat" width={1440} height={820}><SeatSelection /></DCArtboard>
          <DCArtboard id="checkout" label="Passenger & payment" width={1440} height={860}><Checkout /></DCArtboard>
          <DCArtboard id="confirm" label="Confirmation" width={1440} height={1080}><Confirmation /></DCArtboard>
          <DCArtboard id="seat-m" label="Mobile · seat" width={390} height={780}><SeatMobile /></DCArtboard>
          <DCArtboard id="confirm-m" label="Mobile · confirmed" width={390} height={780}><ConfirmMobile /></DCArtboard>
        </DCSection>

        <DCSection id="info" title="Information pages" subtitle="Schedule, fares, about, contact.">
          <DCArtboard id="schedule" label="Schedule" width={1440} height={1620}><Schedule /></DCArtboard>
          <DCArtboard id="fares" label="Fares" width={1440} height={1320}><Fares /></DCArtboard>
          <DCArtboard id="about" label="About" width={1440} height={1820}><About /></DCArtboard>
          <DCArtboard id="contact" label="Contact & FAQ" width={1440} height={1480}><Contact /></DCArtboard>
        </DCSection>
      </DesignCanvas>

      <TweaksPanel title="Tweaks">
        <TweakSection title="Palette">
          <TweakRadio
            value={tweaks.palette}
            onChange={(v) => setTweak('palette', v)}
            options={[
              { value: 'oxblood', label: 'Oxblood' },
              { value: 'navy', label: 'Navy' },
              { value: 'forest', label: 'Forest' },
              { value: 'mono', label: 'Mono' },
            ]}
          />
        </TweakSection>

        <TweakSection title="Type pairing">
          <TweakRadio
            value={tweaks.typePairing}
            onChange={(v) => setTweak('typePairing', v)}
            options={[
              { value: 'editorial', label: 'Editorial (serif heads)' },
              { value: 'swiss', label: 'Swiss (sans heads)' },
            ]}
          />
        </TweakSection>

        <TweakSection title="Density">
          <TweakRadio
            value={tweaks.density}
            onChange={(v) => setTweak('density', v)}
            options={[
              { value: 'compact', label: 'Compact' },
              { value: 'default', label: 'Default' },
              { value: 'spacious', label: 'Spacious' },
            ]}
          />
        </TweakSection>
      </TweaksPanel>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
