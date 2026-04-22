import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export function SignUp() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [touched, setTouched] = useState({
    email: false,
    password: false,
    confirmPassword: false,
    terms: false
  });
  
  const [errors, setErrors] = useState({});
  const errorSummaryRef = useRef(null);
  
  const navigate = useNavigate();

  
  useEffect(() => {
    if (Object.values(touched).some(field => field)) {
      validateForm(false);
    }
  }, [email, password, confirmPassword, acceptTerms]);

  const validateForm = (showAllErrors = true) => {
    const newErrors = {};
    
    
    if (showAllErrors || touched.email) {
      if (email.length < 5 || email.length > 50) {
        newErrors.email = "Le courriel doit contenir entre 5 et 50 caractères.";
      }
      if (!email.includes("@")) {
        newErrors.email = newErrors.email || "Le courriel doit contenir le symbole @.";
      }
    }
    
    
    if (showAllErrors || touched.password) {
      if (password.length < 8 || password.length > 30) {
        newErrors.password = "Le mot de passe doit contenir entre 8 et 30 caractères.";
      }
    }
    
    
    if (showAllErrors || touched.confirmPassword) {
      if (password !== confirmPassword) {
        newErrors.confirmPassword = "Les mots de passe ne correspondent pas.";
      }
    }
    
    
    if (showAllErrors || touched.terms) {
      if (!acceptTerms) {
        newErrors.terms = "Vous devez accepter les conditions d'utilisation.";
      }
    }
    
    setErrors(newErrors);
    
    
    if (Object.keys(newErrors).length > 0 && errorSummaryRef.current && showAllErrors) {
      setTimeout(() => {
        errorSummaryRef.current.focus();
      }, 100);
      return false;
    }
    
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    
    setTouched({
      email: true,
      password: true,
      confirmPassword: true,
      terms: true
    });
    
    
    if (!validateForm(true)) {
      return; 
    }
    
    setIsSubmitting(true);
    
    try {
      const response = await fetch("https://pokemonsapi.herokuapp.com/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ 
          email, 
          password 
        })
      });
      
      if (response.ok) {
        setSuccess(true);
        setErrors({});
        // Réinitialiser le formulaire après un enregistrement réussi
        setEmail("");
        setPassword("");
        setConfirmPassword("");
        setAcceptTerms(false);
        setTouched({
          email: false,
          password: false,
          confirmPassword: false,
          terms: false
        });
      } else {
        const errorData = await response.json();
        setErrors({ server: errorData.message || "Échec de l'inscription. Veuillez réessayer." });
        
        if (errorSummaryRef.current) {
          errorSummaryRef.current.focus();
        }
      }
    } catch (err) {
      setErrors({ server: "Une erreur s'est produite. Veuillez réessayer." });
      
      if (errorSummaryRef.current) {
        errorSummaryRef.current.focus();
      }
    } finally {
      setIsSubmitting(false);
    }
  };
  
  const handleCancel = () => {
    
    setEmail("");
    setPassword("");
    setConfirmPassword("");
    setAcceptTerms(false);
    setErrors({});
    setTouched({
      email: false,
      password: false,
      confirmPassword: false,
      terms: false
    });
  };

  const navigateToLogin = () => {
    navigate("/login");
  };

  
  const handleBlur = (field) => {
    setTouched(prev => ({ ...prev, [field]: true }));
  };

  return (
    <div className="container" role="main">
      <div className="section">
        <h1 className="title is-1 has-text-centered">Sign Up</h1>
        
        {success ? (
          <div className="notification is-success">
            <h2 className="subtitle">Inscription réussie!</h2>
            <p>Votre compte a été créé avec succès.</p>
            <button 
              className="button is-primary mt-4" 
              onClick={navigateToLogin}
            >
              Se connecter
            </button>
          </div>
        ) : (
          <>
            {Object.keys(errors).length > 0 && (
              <div 
                className="notification is-danger" 
                tabIndex="-1" 
                ref={errorSummaryRef}
                role="alert"
                aria-live="assertive"
              >
                <h2 className="subtitle">Les erreurs sont les suivantes:</h2>
                <ul>
                  {Object.values(errors).map((error, index) => (
                    <li key={index}>{error}</li>
                  ))}
                </ul>
              </div>
            )}
            
            <div className="columns is-centered">
              <div className="column is-half">
                <form onSubmit={handleSubmit} noValidate>
                  <div className="field">
                    <label htmlFor="email" className="label">
                      Email
                      <span className="has-text-danger ml-1" aria-hidden="true">*</span>
                    </label>
                    <div className="control">
                      <input
                        id="email"
                        className={`input ${errors.email ? 'is-danger' : ''}`}
                        type="email"
                        placeholder="e.g. e1234567@site.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        onBlur={() => handleBlur('email')}
                        required
                        aria-required="true"
                        aria-invalid={errors.email ? "true" : "false"}
                        aria-describedby="email-requirements"
                        autoComplete="email"
                      />
                    </div>
                    <p id="email-requirements" className={`help ${errors.email ? 'has-text-danger' : ''}`}>
                      Le courriel doit contenir le symbole @ et entre 5 et 50 caractères.
                    </p>
                  </div>
                  
                  <div className="field">
                    <label htmlFor="password" className="label">
                      Mot de passe
                      <span className="has-text-danger ml-1" aria-hidden="true">*</span>
                    </label>
                    <div className="control">
                      <input
                        id="password"
                        className={`input ${errors.password ? 'is-danger' : ''}`}
                        type="password"
                        placeholder="Mot de passe"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        onBlur={() => handleBlur('password')}
                        required
                        aria-required="true"
                        aria-invalid={errors.password ? "true" : "false"}
                        aria-describedby="password-requirements"
                        autoComplete="new-password"
                      />
                    </div>
                    <p id="password-requirements" className={`help ${errors.password ? 'has-text-danger' : ''}`}>
                      Le mot de passe doit contenir entre 8 et 30 caractères.
                    </p>
                  </div>
                  
                  <div className="field">
                    <label htmlFor="confirmPassword" className="label">
                      Confirmer mot de passe
                      <span className="has-text-danger ml-1" aria-hidden="true">*</span>
                    </label>
                    <div className="control">
                      <input
                        id="confirmPassword"
                        className={`input ${errors.confirmPassword ? 'is-danger' : ''}`}
                        type="password"
                        placeholder="Confirmer le mot de passe"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        onBlur={() => handleBlur('confirmPassword')}
                        required
                        aria-required="true"
                        aria-invalid={errors.confirmPassword ? "true" : "false"}
                        aria-describedby="confirm-password-requirements"
                        autoComplete="new-password"
                      />
                    </div>
                    <p id="confirm-password-requirements" className={`help ${errors.confirmPassword ? 'has-text-danger' : ''}`}>
                      Les mots de passe doivent être identiques.
                    </p>
                  </div>
                  
                  <div className="field">
                    <div className="control">
                      <label className="checkbox">
                        <input
                          id="terms"
                          type="checkbox"
                          checked={acceptTerms}
                          onChange={(e) => setAcceptTerms(e.target.checked)}
                          onBlur={() => handleBlur('terms')}
                          aria-required="true"
                          aria-invalid={errors.terms ? "true" : "false"}
                        />
                        <span className="ml-2">
                          J'accepte les conditions 
                          <span className="has-text-danger ml-1" aria-hidden="true">*</span>
                        </span>
                      </label>
                    </div>
                    {errors.terms && <p className="help has-text-danger">{errors.terms}</p>}
                  </div>
                  
                  <div className="field is-grouped is-grouped-centered mt-5">
                    <div className="control">
                      <button 
                        type="submit" 
                        className={`button is-primary ${isSubmitting ? 'is-loading' : ''}`}
                        disabled={isSubmitting}
                      >
                        Sign Up
                      </button>
                    </div>
                    <div className="control">
                      <button 
                        type="button" 
                        className="button is-light" 
                        onClick={handleCancel}
                      >
                        Annuler
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}