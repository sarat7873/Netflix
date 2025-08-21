export const Footer = () => {
  return (
    <footer className="section-footer">
      <div className="footer-container container">
        <div className="content_1">
           <p>
            Welcome to Netflix Store, your ultimate destination for
            entertainment and exclusive merchandise!
          </p>
          <img src="https://i.postimg.cc/Nj9dgJ98/cards.png" alt="payment cards" />
        </div>
        <div className="content_2">
          <h4>SHOPPING</h4>
          <a href="#">Netflix Originals</a>
          <a href="#">Popular Series</a>
          <a href="#">Movies</a>
          <a href="#">Deals & Discounts</a>
        </div>
        <div className="content_3">
          <h4>Experience</h4>
          <a href="./contact.html">Contact Netflix</a>
          <a href="#" target="_blank">
            Payment Method
          </a>
          <a href="#" target="_blank">
            Delivery
          </a>
          <a href="#" target="_blank">
            Return and Exchange
          </a>
        </div>
        <div className="content_4">
          <h4>NEWSLETTER</h4>
          <p>
            Be the first to know about new
            <br />
            shows, releases & promos!
          </p>
          <div className="f-mail">
            <input type="email" placeholder="Your Email" />
            <i className="bx bx-envelope"></i>
          </div>
          <hr />
        </div>
      </div>

      {/* Footer Design Credit */}
      <div className="f-design">
        <div className="f-design-txt">
          <p>Design and Code by Sarat</p>
        </div>
      </div>
    </footer>
  );
};
