import React, { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import "../style/Login.css";
import { GoogleAuth } from "../assets";
// Validation schemas
const phoneSchema = Yup.object().shape({
  phone: Yup.string()
    .matches(/^[6-9]\d{9}$/, "Enter a valid 10-digit phone number")
    .required("Phone number is required"),
});

const otpSchema = Yup.object().shape({
  otp: Yup.string()
    .matches(/^\d{6}$/, "OTP must be exactly 6 digits")
    .required("OTP is required"),
});

const Login = ({ setShowLogin, showLogin }) => {
  const [step, setStep] = useState(1);
  const [phoneNumber, setPhoneNumber] = useState("");

  const handlePhoneSubmit = (values, { setSubmitting }) => {
    console.log("Phone Number:", values.phone);
    setPhoneNumber(values.phone);
    setTimeout(() => {
      setStep(2);
      setSubmitting(false);
    }, 1000);
  };

  const handleOtpSubmit = (values, { setSubmitting }) => {
    console.log("OTP:", values.otp);
    console.log("Phone:", phoneNumber);
    setTimeout(() => {
      alert("Login Successful!");
      setSubmitting(false);
    }, 1000);
  };

  return (
    <div className="login-container">
      {/* Progress Bar */}
      <div className="progress-container">
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: step === 1 ? "50%" : "100%" }}
          ></div>
        </div>
        <div className="progress-labels">
          <span className={step >= 1 ? "active" : ""}>Phone</span>
          <span className={step >= 2 ? "active" : ""}>Verify</span>
        </div>
      </div>

      <div className="login-card">
        <div className="card-header">
          <h1>{step === 1 ? "Welcome Back" : "Verify OTP"}</h1>
          <p>
            {step === 1
              ? "Enter your phone number to continue"
              : `We've sent a 6-digit code to ${phoneNumber}`}
          </p>
        </div>

        {step === 1 ? (
          <Formik
            initialValues={{ phone: "" }}
            validationSchema={phoneSchema}
            onSubmit={handlePhoneSubmit}
          >
            {({ isSubmitting, errors, touched, handleSubmit }) => (
              <div className="form" onSubmit={handleSubmit}>
                <div className="input-group">
                  <Field
                    type="tel"
                    name="phone"
                    placeholder="Enter your phone number"
                    className={`input-field ${
                      errors.phone && touched.phone ? "error" : ""
                    }`}
                  />
                  <ErrorMessage
                    name="phone"
                    component="div"
                    className="error-message"
                  />
                </div>

                <button
                  type="button"
                  disabled={isSubmitting}
                  className={`submit-button ${isSubmitting ? "loading" : ""}`}
                  onClick={handleSubmit}
                >
                  {isSubmitting ? (
                    <>
                      <div className="spinner"></div>
                      Sending...
                    </>
                  ) : (
                    "Continue"
                  )}
                </button>
                <span className="span-or-login">Or</span>
                <button
                  className="continue-G-auth"
                  onClick={() => setShowLogin(!showLogin)}
                >
                  Continue with Google{" "}
                  <img src={GoogleAuth} alt="" className="image-gAuth" />
                </button>
              </div>
            )}
          </Formik>
        ) : (
          <Formik
            initialValues={{ otp: "" }}
            validationSchema={otpSchema}
            onSubmit={handleOtpSubmit}
          >
            {({
              isSubmitting,
              errors,
              touched,
              values,
              setFieldValue,
              handleSubmit,
            }) => (
              <div className="form">
                <div className="input-group">
                  <div className="otp-container">
                    {[...Array(6)].map((_, index) => (
                      <input
                        key={index}
                        type="text"
                        maxLength="1"
                        className={`otp-input ${
                          errors.otp && touched.otp ? "error" : ""
                        }`}
                        // value={values.otp[index] || ""}
                        onChange={(e) => {
                          const value = e.target.value;
                          if (/^\d?$/.test(value)) {
                            const newOtp = values.otp.split("");
                            newOtp[index] = value;
                            setFieldValue("otp", newOtp.join(""));

                            if (value && index < 5) {
                              const nextInput =
                                e.target.parentNode.children[index + 1];
                              nextInput?.focus();
                            }
                          }
                        }}
                        onKeyDown={(e) => {
                          if (
                            e.key === "Backspace" &&
                            !values.otp[index] &&
                            index > 0
                          ) {
                            const prevInput =
                              e.target.parentNode.children[index - 1];
                            prevInput?.focus();
                          }
                        }}
                      />
                    ))}
                  </div>
                  <ErrorMessage
                    name="otp"
                    component="div"
                    className="error-message"
                  />
                </div>

                <button
                  type="button"
                  disabled={isSubmitting}
                  className={`submit-button ${isSubmitting ? "loading" : ""}`}
                  onClick={handleSubmit}
                >
                  {isSubmitting ? (
                    <>
                      <div className="spinner"></div>
                      Verifying...
                    </>
                  ) : (
                    "Verify"
                  )}
                </button>

                <button
                  type="button"
                  className="back-button"
                  onClick={() => setStep(1)}
                >
                  Back to Phone
                </button>
              </div>
            )}
          </Formik>
        )}
      </div>
    </div>
  );
};

export default Login;
