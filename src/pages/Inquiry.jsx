import { useState } from "react";
const initialForm = {
 name: "", email: "", destination: "",
 travelDate: "", travelers: "1", message: ""
};
function validateForm(form) {
 const errors = {};
 if (!form.name.trim()) errors.name = "Name is required.";
 if (!form.email.trim()) errors.email = "Email is required.";
 else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
 errors.email = "Please enter a valid email address.";
 if (!form.destination) errors.destination = "Please select a destination.";
 if (!form.travelDate) errors.travelDate = "Please choose a travel date.";
 if (!form.travelers || Number(form.travelers) < 1)
 errors.travelers = "At least 1 traveler is required.";
 if (!form.message.trim()) errors.message = "Please enter your message.";
 return errors;
}
export default function Inquiry() {
 const [form, setForm] = useState(initialForm);
 const [errors, setErrors] = useState({});
 const [success, setSuccess] = useState("");
 function handleChange(event) {
 const { name, value } = event.target;
 setForm(previous => ({ ...previous, [name]: value }));
 setErrors(previous => ({ ...previous, [name]: "" }));
 setSuccess("");
 }
 function handleSubmit(event) {
 event.preventDefault();
 const validationErrors = validateForm(form);
 setErrors(validationErrors);
 if (Object.keys(validationErrors).length > 0) {
 setSuccess("");
 return;
 }
 // Frontend-only: no API call and no database save.
 setSuccess(`Thank you, ${form.name.trim()}! Your inquiry is valid and submitted locally.`);
 setForm(initialForm);
 setErrors({});
 }
 return (
 <main className="page-container inquiry-page">
 <h1>Travel Inquiry</h1>
 {success && <div className="success-message" role="status">{success}</div>}
 <form className="inquiry-form" onSubmit={handleSubmit} noValidate>
 <label>Full name
 <input name="name" value={form.name} onChange={handleChange} />
 {errors.name && <small className="error-message">{errors.name}</small>}
 </label>
 <label>Email address
 <input name="email" type="email" value={form.email} onChange={handleChange} />
 {errors.email && <small className="error-message">{errors.email}</small>}
 </label>
 <label>Destination
 <select name="destination" value={form.destination} onChange={handleChange}>
 <option value="">Select a destination</option>
 <option value="Manali">Manali</option>
 <option value="Goa">Goa</option>
 <option value="Jaipur">Jaipur</option>
 <option value="Kerala">Kerala</option>
 </select>
 {errors.destination && <small className="error-message">{errors.destination}</small>}
 </label>
 <label>Travel date
 <input name="travelDate" type="date" value={form.travelDate} onChange={handleChange} />
 {errors.travelDate && <small className="error-message">{errors.travelDate}</small>}
 </label>
 <label>Number of travelers
 <input name="travelers" type="number" min="1" value={form.travelers} onChange={handleChange} />
 {errors.travelers && <small className="error-message">{errors.travelers}</small>}
 </label>
 <label>Message
 <textarea name="message" rows="5" value={form.message} onChange={handleChange} />
 {errors.message && <small className="error-message">{errors.message}</small>}
 </label>
 <button type="submit">Submit inquiry</button>
 </form>
 </main>
 );
}
