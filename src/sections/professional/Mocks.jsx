/* ------------------------------------------------------------------
   Coded UI mockups for the confidential / image-less Obaknil products.
   Abstracted wireframe-fidelity screens in Obaknil's blue + sun-yellow
   palette — they read as product UI without exposing NDA content.
------------------------------------------------------------------- */

function Browser({ children, url = 'obaknil.com' }) {
  return (
    <div className="mock-browser">
      <div className="mock-browser__bar">
        <i />
        <i />
        <i />
        <span className="mock-browser__url">{url}</span>
      </div>
      <div className="mock-browser__body">{children}</div>
    </div>
  );
}

export function BookingMock() {
  return (
    <Browser>
      <div className="mk-booking">
        <div className="mk-booking__hero">
          <img src={import.meta.env.BASE_URL + 'images/obaknil-banner.webp'} alt="" loading="lazy" />
          <div className="mk-booking__search">
            <span className="mk-field mk-field--wide">
              <b>Where to?</b>Cox’s Bazar, Bangladesh
            </span>
            <span className="mk-field">
              <b>Check-in</b>28 Nov
            </span>
            <span className="mk-field">
              <b>Check-out</b>29 Nov
            </span>
            <span className="mk-field">
              <b>Guests</b>2 · 1 room
            </span>
            <span className="mk-btn">Search</span>
          </div>
        </div>
        <div className="mk-booking__results">
          {[
            ['Sea Pearl Resort', '৳ 8,450', 4.8],
            ['Long Beach Hotel', '৳ 6,900', 4.6],
            ['Ocean Paradise', '৳ 7,250', 4.7]
          ].map(([n, p, r], i) => (
            <div key={n} className="mk-room" style={{ '--h': `${200 + i * 14}` }}>
              <span className="mk-room__img" />
              <span className="mk-room__name">{n}</span>
              <span className="mk-room__meta">
                <em>★ {r}</em>
                <strong>{p}</strong>
              </span>
            </div>
          ))}
        </div>
      </div>
    </Browser>
  );
}

export function SuperAdminMock() {
  const bars = [38, 52, 44, 66, 58, 74, 62, 84, 70, 92, 78, 88];
  return (
    <Browser url="admin.obaknil.com">
      <div className="mk-dash">
        <aside className="mk-dash__side">
          <span className="mk-dash__logo" />
          {['Overview', 'Hotels', 'Bookings', 'Users', 'Pricing', 'Promotions', 'Reports'].map((l, i) => (
            <span key={l} className={`mk-nav ${i === 0 ? 'is-on' : ''}`}>
              <i />
              {l}
            </span>
          ))}
        </aside>
        <div className="mk-dash__main">
          <div className="mk-kpis">
            {[
              ['Bookings', '1,284', '+12.4%'],
              ['Revenue', '৳ 9.6M', '+8.1%'],
              ['Hotels', '312', '+5'],
              ['Cancel rate', '3.2%', '−0.6%']
            ].map(([l, v, d]) => (
              <div key={l} className="mk-kpi">
                <span>{l}</span>
                <strong>{v}</strong>
                <em>{d}</em>
              </div>
            ))}
          </div>
          <div className="mk-chart">
            <div className="mk-chart__head">
              <strong>Platform bookings</strong>
              <span>Last 12 weeks</span>
            </div>
            <div className="mk-chart__bars">
              {bars.map((b, i) => (
                <i key={i} style={{ height: `${b}%`, animationDelay: `${i * 40}ms` }} />
              ))}
            </div>
          </div>
          <div className="mk-table">
            {[0, 1, 2].map(r => (
              <div key={r} className="mk-row">
                <i />
                <span />
                <span />
                <b className={r === 1 ? 'is-pending' : ''}>{r === 1 ? 'Pending' : 'Active'}</b>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Browser>
  );
}

export function HotelierMock() {
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  const rooms = ['Deluxe King', 'Twin Ocean', 'Family Suite', 'Standard'];
  const state = (r, d) => ((r * 7 + d * 3) % 5 === 0 ? 'sold' : (r + d) % 4 === 0 ? 'low' : 'open');
  return (
    <Browser url="partner.obaknil.com">
      <div className="mk-hotel">
        <div className="mk-hotel__head">
          <strong>Availability & rates</strong>
          <span className="mk-seg">
            <i className="is-on">Week</i>
            <i>Month</i>
          </span>
        </div>
        <div className="mk-grid">
          <span />
          {days.map((d, i) => (
            <span key={i} className="mk-grid__day">
              {d}
              <em>{24 + i}</em>
            </span>
          ))}
          {rooms.map((room, r) => (
            <div key={room} className="mk-grid__row">
              <span className="mk-grid__room">{room}</span>
              {days.map((_, d) => (
                <span key={d} className={`mk-cell mk-cell--${state(r, d)}`}>
                  {state(r, d) === 'sold' ? '—' : `${(3 + ((r + d) % 4))}`}
                </span>
              ))}
            </div>
          ))}
        </div>
        <div className="mk-hotel__foot">
          <span className="mk-legend mk-legend--open">Open</span>
          <span className="mk-legend mk-legend--low">Low</span>
          <span className="mk-legend mk-legend--sold">Sold out</span>
          <span className="mk-btn mk-btn--sm">Update rates</span>
        </div>
      </div>
    </Browser>
  );
}

export function MobileMock({ images }) {
  return (
    <div className="mk-phones">
      {images.map((src, i) => (
        <div key={src} className={`mk-phone mk-phone--${i}`}>
          <img src={src} alt={i === 0 ? 'Obaknil app splash screen' : 'Obaknil app home screen with hotel search'} loading="lazy" width="738" height="1600" />
        </div>
      ))}
    </div>
  );
}
