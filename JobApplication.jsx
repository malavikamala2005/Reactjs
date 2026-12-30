import { useState } from 'react'

function JobApplication() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [role, setRole] = useState('')
  const [experience, setExperience] = useState('')
  const [skills, setSkills] = useState('')
  const [message, setMessage] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (name === '' || email === '' || phone === '' || role === '') {
      setMessage('Name, Email, Phone, Role ellame type pannu ma ❌')
    } else if (agree === false) {
      setMessage('I agree tick pannu ma ❌')
    } else {
      setMessage('Thanks ' + name + '! ' + role + ' job apply 😘')
    }
  }

  return (
    <div
      className="container-fluid d-flex justify-content-center align-items-center bg-info py-4"
      style={{ minHeight: '100vh' }}
    >
      <div className="card p-4 shadow" style={{ width: '450px' }}>
        <h2 className="text-center text-danger fw-bold">💻 IT Company</h2>
        <p className="text-center text-secondary fw-bold mb-3">
          Job Application Form
        </p>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label fw-bold">Full Name</label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-bold">Email</label>
            <input
              type="email"
              className="form-control"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-bold">Phone Number</label>
            <input
              type="tel"
              className="form-control"
              placeholder="Enter phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-bold">Job Role</label>
            <select
              className="form-select"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="">-- Select Role --</option>
              <option>Frontend Developer</option>
              <option>Backend Developer</option>
              <option>Full Stack Developer</option>
              <option>React Developer</option>
              <option>UI/UX Designer</option>
              <option>Tester / QA</option>
              <option>HR</option>
            </select>
          </div>

          <div className="mb-3">
            <label className="form-label fw-bold">Experience</label>
            <select
              className="form-select"
              value={experience}
              onChange={(e) => setExperience(e.target.value)}
            >
              <option value="">-- Select Experience --</option>
              <option>Fresher</option>
              <option>0 - 1 Year</option>
              <option>1 - 3 Years</option>
              <option>3 - 5 Years</option>
              <option>5+ Years</option>
            </select>
          </div>

          <div className="mb-3">
            <label className="form-label fw-bold">Skills</label>
            <input
              type="text"
              className="form-control"
              placeholder="Ex: React, HTML, CSS, JavaScript"
              value={skills}
              onChange={(e) => setSkills(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-bold">Resume Upload</label>
            <input type="file" className="form-control" />
          </div>
            <div className="d-flex justify-content-between align-items-center flex-nowrap w-100">
            
          

            <button
              type="submit"
              className="btn btn-success fw-bold px-4 text-nowrap flex-shrink-0"
            >
              Apply Now
            </button>
          </div>
        </form>

        <h3 className="text-center text-warning mt-3 fs-6">{message}</h3>
      </div>
    </div>
  )
}

export default JobApplication