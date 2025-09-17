import { useState } from "react";
import { User, Mail, Building2, MapPin, Briefcase } from "lucide-react";
import Modal from "./Modal";

const AddUserModal = ({ show, onClose, onAddUser }) => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    companyName: "",
    role: "",
    country: "",
  });

  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.firstName.trim()) newErrors.firstName = "First name is required";
    if (!formData.lastName.trim()) newErrors.lastName = "Last name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const newUser = {
      id: Date.now(),
      firstName: formData.firstName.trim(),
      lastName: formData.lastName.trim(),
      email: formData.email.trim(),
      company: {
        name: formData.companyName.trim() || "N/A",
        title: formData.role.trim() || "N/A",
      },
      address: { country: formData.country.trim() || "N/A" },
      role: formData.role.trim(),
      isLocal: true,
    };

    onAddUser(newUser);
    handleClose();
  };

  const handleClose = () => {
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      companyName: "",
      role: "",
      country: "",
    });
    setErrors({});
    onClose();
  };

  return (
    <Modal show={show} title="Add New User" onClose={handleClose}>
      <form onSubmit={handleSubmit}>
        <div className="row g-3">
          {/* First Name */}
          <div className="col-md-6">
            <label className="form-label">
              <User size={16} className="me-1" /> First Name <span className="text-danger">*</span>
            </label>
            <input
              type="text"
              className={`form-control ${errors.firstName ? "is-invalid" : ""}`}
              name="firstName"
              value={formData.firstName}
              onChange={handleInputChange}
              placeholder="Enter first name"
            />
            {errors.firstName && <div className="invalid-feedback">{errors.firstName}</div>}
          </div>

          {/* Last Name */}
          <div className="col-md-6">
            <label className="form-label">
              <User size={16} className="me-1" /> Last Name <span className="text-danger">*</span>
            </label>
            <input
              type="text"
              className={`form-control ${errors.lastName ? "is-invalid" : ""}`}
              name="lastName"
              value={formData.lastName}
              onChange={handleInputChange}
              placeholder="Enter last name"
            />
            {errors.lastName && <div className="invalid-feedback">{errors.lastName}</div>}
          </div>

          {/* Email */}
          <div className="col-12">
            <label className="form-label">
              <Mail size={16} className="me-1" /> Email <span className="text-danger">*</span>
            </label>
            <input
              type="email"
              className={`form-control ${errors.email ? "is-invalid" : ""}`}
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="Enter email address"
            />
            {errors.email && <div className="invalid-feedback">{errors.email}</div>}
          </div>

          {/* Company */}
          <div className="col-md-6">
            <label className="form-label">
              <Building2 size={16} className="me-1" /> Company Name
            </label>
            <input
              type="text"
              className="form-control"
              name="companyName"
              value={formData.companyName}
              onChange={handleInputChange}
              placeholder="Enter company name"
            />
          </div>

          {/* Role */}
          <div className="col-md-6">
            <label className="form-label">
              <Briefcase size={16} className="me-1" /> Role
            </label>
            <input
              type="text"
              className="form-control"
              name="role"
              value={formData.role}
              onChange={handleInputChange}
              placeholder="Enter role/title"
            />
          </div>

          {/* Country */}
          <div className="col-12">
            <label className="form-label">
              <MapPin size={16} className="me-1" /> Country
            </label>
            <input
              type="text"
              className="form-control"
              name="country"
              value={formData.country}
              onChange={handleInputChange}
              placeholder="Enter country"
            />
          </div>
        </div>

        <div className="modal-footer mt-3">
          <button type="button" className="btn btn-secondary" onClick={handleClose}>
            Cancel
          </button>
          <button
            type="submit"
            className="btn btn-primary"
            disabled={!formData.firstName || !formData.lastName || !formData.email}
          >
            Add User
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default AddUserModal;
