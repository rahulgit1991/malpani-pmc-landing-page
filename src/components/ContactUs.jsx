import { useState } from "react";
import './ContactUs.css';
import aboutGradientLinehorizontal from "../assets/aboutGradientLinehorizontal.png"

function ContactUs() {
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
  });

  const [message, setMessage] = useState("");
  const [messageColor, setMessageColor] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const preventCopyPaste = (e) => {
    e.preventDefault();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.mobile || !formData.email) {
      setMessageColor("red");
      setMessage("Please fill all the required fields.");
      return;
    }

    setLoading(true);
    setMessage("");

    const payload = {
      data: {
        name: formData.name.trim(),
        email: formData.email.trim(),
        mobile_no: formData.mobile.trim(),
        locale: "zh",
        source: "Footer",
      },
    };

    try {
      const response = await fetch(
        "https://malpani-cms.firsteconomy.com/api/enquire-forms",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization:
              "Bearer aee573269a8e8da9d902e0d11fb6dd054b30f784f1a3de37d1de25e0d0199027c7e8128703a9743580a9a3eaa47b502a8907752cbf22e38022709ca6ff974cd1882461cb14cadf4e495ca3cc48e963283b5a03092b988f8a230c05db5170387f7544720eca037f1b1438764307f9651339b7b0965a5182a23fcb07ed8e36727c",
          },
          body: JSON.stringify(payload),
        }
      );

      if (response.ok) {
        setMessageColor("green");
        setMessage("Form submitted successfully!");
        setFormData({ name: "", mobile: "", email: "" });
      } else {
        setMessageColor("red");
        setMessage("Failed to submit the form. Please try again.");
      }
    } catch (error) {
      setMessageColor("red");
      setMessage("Network error. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      className="section-padding contact-us"
      id="enquire-now"
    >
      <div className="container">

        {/* Header */}
        <div className="row contact-row">
          <div className="col-2 mob-no"></div>

          <div className="col-3 mob-responsive contact-title-outer">
            <div className="banner-text1">
              <h3 className="banner-title">
                CONTACT <br />
                US <span className="banner-subtitle">today</span>
              </h3>
            </div>
          </div>

          <div className="col-5 mob-responsive contact-text-outer">
            <div className="content-text">
              <p>
                Fill out the form and let our team assist you with solutions
                tailored to your needs. Enquire now and make your aspirations a
                reality!
              </p>
            </div>
          </div>
        </div>

        {/* Form */}
        <form className="custom-form" onSubmit={handleSubmit}>
          <div className="row">
            <div className="col-12 col-md-4 mob-responsive">
              <input
                type="text"
                name="name"
                className="form-control"
                placeholder="Name"
                value={formData.name}
                onChange={handleChange}
                onPaste={preventCopyPaste}
                onCopy={preventCopyPaste}
                required
              />
            </div>

            <div className="col-12 col-md-4 mob-responsive">
              <input
                type="number"
                name="mobile"
                className="form-control"
                placeholder="Mobile Number"
                value={formData.mobile}
                onChange={handleChange}
                onPaste={preventCopyPaste}
                onCopy={preventCopyPaste}
                required
              />
            </div>

            <div className="col-12 col-md-4 mob-responsive">
              <input
                type="email"
                name="email"
                className="form-control"
                placeholder="E-Mail"
                value={formData.email}
                onChange={handleChange}
                onPaste={preventCopyPaste}
                onCopy={preventCopyPaste}
                required
              />
            </div>

            <button
              type="submit"
              className="view-all-cta"
              disabled={loading}
            >
              {loading ? "Submitting..." : "SUBMIT"}
            </button>

            {message && (
              <div
                style={{
                  marginTop: "10px",
                  color: messageColor,
                }}
              >
                {message}
              </div>
            )}
          </div>
        </form>

        <img
          src={aboutGradientLinehorizontal}
          className="contact-separate"
          alt=""
        />
      </div>
    </section>
  );
}

export default ContactUs;
