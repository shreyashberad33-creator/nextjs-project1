"use client";
export default function Footer() {
    return (
      <footer className="saas-footer">
  
        <div className="footer-widget">
          <div className="container">
            <div className="row">
  
              <div className="col-lg-4 col-md-6 col-sm-12">
                <div className="widget about-widget">
                  <img
                    src="http://fastfolio.tech/assets/front/img/60f576b00d941.png"
                    alt="Logo"
                    style={{ maxWidth: "150px" }}
                  />
                  <p>
                    We are an award winning multinational company.
                  </p>
                </div>
              </div>
  
              <div className="col-lg-4 col-md-6 col-sm-12">
                <div className="widget useful-link-widget">
                  <h4>Useful Links</h4>
                  <ul>
                    <li><a href="#">Our Blogs</a></li>
                    <li><a href="#">Contact Us</a></li>
                    <li><a href="#">Privacy Policy</a></li>
                    <li><a href="#">Terms & Conditions</a></li>
                  </ul>
                </div>
              </div>
  
              <div className="col-lg-4 col-md-6 col-sm-12">
                <div className="widget newsletter-widget">
                  <h4>Newsletter</h4>
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      alert("Subscribed!");
                    }}
                  >
                    <input
                      type="email"
                      placeholder="Enter your email"
                      required
                    />
                    <button type="submit">Subscribe</button>
                  </form>
                </div>
              </div>
  
            </div>
          </div>
        </div>
  
        <p style={{ textAlign: "center", marginTop: "20px" }}>
          © {new Date().getFullYear()} Profilex
        </p>
  
      </footer>
    );
  }