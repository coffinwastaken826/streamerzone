import { plans } from '../lib/site';

export default function PricingCards() {
  return (
    <div className="pricing-grid">
      {plans.map((plan) => (
        <article key={plan.name} className={`plan tilt${plan.popular ? ' popular' : ''}`}>
          {plan.popular && <span className="badge">MOST POPULAR</span>}
          <h3>{plan.name}</h3>
          <div className="price">
            £{plan.price}
            <small> / {plan.months} mo</small>
          </div>
          <p className="per">{plan.perMonth}</p>
          <ul>
            {plan.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
          <a
            className={`btn ${plan.popular ? 'btn-grad' : 'btn-ghost'}`}
            href={plan.link}
            target="_blank"
            rel="noopener"
          >
            Get {plan.name}
          </a>
        </article>
      ))}
    </div>
  );
}
