import {
  User, Briefcase, Building, Quote, Mail as MailIcon, Phone,
  Twitter, Linkedin, Github, Instagram, Globe, Link as LinkIcon, Image, X, Plus
} from 'lucide-react'

function SignatureForm({ formData, onChange }) {
  const handleChange = (e) => {
    const { id, value, type } = e.target
    if (type === 'number') {
      onChange(id, Number(value))
    } else {
      onChange(id, value)
    }
  }

  const handleImageUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        onChange('logoUrl', event.target.result)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleClearImage = () => {
    onChange('logoUrl', '')
  }

  const handleAddCustomField = () => {
    onChange('customFields', [...formData.customFields, { id: Date.now().toString(), label: '', value: '' }])
  }

  const handleRemoveCustomField = (id) => {
    onChange('customFields', formData.customFields.filter(f => f.id !== id))
  }

  const handleCustomFieldChange = (id, key, val) => {
    onChange('customFields', formData.customFields.map(f => f.id === id ? { ...f, [key]: val } : f))
  }

  return (
    <section className="input-section fade-up" style={{ animationDelay: '0.2s' }}>
      <form id="signature-form" onSubmit={(e) => e.preventDefault()}>

        {/* SECTION 1: IDENTITY */}
        <div className="form-section">
          <div className="form-section-title">
            <span>Identity</span>
          </div>
          <div className="input-grid">
            {/* Row 1: Full Name | Job Title */}
            <div className="input-wrapper input-with-icon">
              <User size={18} className="input-icon" />
              <input
                type="text"
                id="fullName"
                placeholder="Full Name"
                value={formData.fullName}
                onChange={handleChange}
              />
            </div>
            <div className="input-wrapper input-with-icon">
              <Briefcase size={18} className="input-icon" />
              <input
                type="text"
                id="jobTitle"
                placeholder="Job Title"
                value={formData.jobTitle}
                onChange={handleChange}
              />
            </div>

            {/* Row 2: Company | Pronouns */}
            <div className="input-wrapper input-with-icon">
              <Building size={18} className="input-icon" />
              <input
                type="text"
                id="companyName"
                placeholder="Company"
                value={formData.companyName}
                onChange={handleChange}
              />
            </div>
            <div className="input-wrapper input-with-icon">
              <Quote size={18} className="input-icon" />
              <input
                type="text"
                id="pronouns"
                placeholder="Pronouns (e.g., they/them)"
                value={formData.pronouns}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>

        {/* SECTION 2: CONTACT */}
        <div className="form-section">
          <div className="form-section-title">
            <span>Contact</span>
          </div>
          <div className="input-grid">
            {/* Row 1: Email | Phone */}
            <div className="input-wrapper input-with-icon">
              <MailIcon size={18} className="input-icon" />
              <input
                type="email"
                id="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
              />
            </div>
            <div className="input-wrapper input-with-icon">
              <Phone size={18} className="input-icon" />
              <input
                type="tel"
                id="phone"
                placeholder="Phone"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>

        {/* SECTION 3: SOCIAL LINKS */}
        <div className="form-section">
          <div className="form-section-title">
            <span>Social Links</span>
          </div>
          <div className="input-grid">
            {/* Twitter */}
            <div className="input-wrapper input-with-icon">
              <Twitter size={18} className="input-icon" />
              <input
                type="text"
                id="twitterHandle"
                placeholder="Twitter Handle"
                value={formData.twitterHandle}
                onChange={handleChange}
              />
            </div>
            <div className="input-wrapper input-with-icon">
              <LinkIcon size={18} className="input-icon" />
              <input
                type="url"
                id="twitterUrl"
                placeholder="Twitter URL"
                value={formData.twitterUrl}
                onChange={handleChange}
              />
            </div>

            {/* LinkedIn */}
            <div className="input-wrapper input-with-icon">
              <Linkedin size={18} className="input-icon" />
              <input
                type="text"
                id="linkedinHandle"
                placeholder="LinkedIn Handle"
                value={formData.linkedinHandle}
                onChange={handleChange}
              />
            </div>
            <div className="input-wrapper input-with-icon">
              <LinkIcon size={18} className="input-icon" />
              <input
                type="url"
                id="linkedinUrl"
                placeholder="LinkedIn URL"
                value={formData.linkedinUrl}
                onChange={handleChange}
              />
            </div>

            {/* GitHub */}
            <div className="input-wrapper input-with-icon">
              <Github size={18} className="input-icon" />
              <input
                type="text"
                id="githubHandle"
                placeholder="GitHub Handle"
                value={formData.githubHandle}
                onChange={handleChange}
              />
            </div>
            <div className="input-wrapper input-with-icon">
              <LinkIcon size={18} className="input-icon" />
              <input
                type="url"
                id="githubUrl"
                placeholder="GitHub URL"
                value={formData.githubUrl}
                onChange={handleChange}
              />
            </div>

            {/* Instagram */}
            <div className="input-wrapper input-with-icon">
              <Instagram size={18} className="input-icon" />
              <input
                type="text"
                id="instagramHandle"
                placeholder="Instagram Handle"
                value={formData.instagramHandle}
                onChange={handleChange}
              />
            </div>
            <div className="input-wrapper input-with-icon">
              <LinkIcon size={18} className="input-icon" />
              <input
                type="url"
                id="instagramUrl"
                placeholder="Instagram URL"
                value={formData.instagramUrl}
                onChange={handleChange}
              />
            </div>

            {/* Website */}
            <div className="input-wrapper input-with-icon">
              <Globe size={18} className="input-icon" />
              <input
                type="text"
                id="websiteLabel"
                placeholder="Website Label"
                value={formData.websiteLabel}
                onChange={handleChange}
              />
            </div>
            <div className="input-wrapper input-with-icon">
              <LinkIcon size={18} className="input-icon" />
              <input
                type="url"
                id="websiteUrl"
                placeholder="Website URL"
                value={formData.websiteUrl}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>

        {/* SECTION 4: BRANDING */}
        <div className="form-section">
          <div className="form-section-title">
            <span>Branding</span>
          </div>

          {/* Logo */}
          <div className="input-grid" style={{ marginBottom: '16px' }}>
            <div className="input-wrapper full-width input-with-icon">
              <Image size={18} className="input-icon" />
              <input
                type="url"
                id="logoUrl"
                placeholder="Logo URL or upload image"
                value={formData.logoUrl && formData.logoUrl.startsWith('data:') ? 'Image uploaded' : formData.logoUrl}
                readOnly={formData.logoUrl && formData.logoUrl.startsWith('data:')}
                onChange={handleChange}
              />
              {formData.logoUrl && (
                <button
                  type="button"
                  className="clear-image-btn"
                  onClick={handleClearImage}
                  title="Remove image"
                >
                  <X size={18} />
                </button>
              )}
              <label className="upload-label">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  style={{ display: 'none' }}
                />
                <span className="upload-button">Upload</span>
              </label>
            </div>
          </div>

          {/* Font Selection & Size Slider */}
          <div className="input-grid" style={{ marginBottom: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{ fontSize: '12px', color: '#888', fontWeight: '500', flexShrink: 0 }}>Font</span>
              <select
                id="fontFamily"
                value={formData.fontFamily}
                onChange={handleChange}
                style={{ flex: 1 }}
              >
                <option value="Inter">Inter</option>
                <option value="Outfit">Outfit</option>
                <option value="Arial">Arial</option>
                <option value="Georgia">Georgia</option>
                <option value="Courier New">Courier New</option>
              </select>
            </div>

            <div className="slider-wrapper">
              <span style={{ fontSize: '12px', color: '#888', fontWeight: '500', flexShrink: 0 }}>Size</span>
              <input
                type="range"
                id="fontSize"
                min="10"
                max="20"
                value={formData.fontSize}
                onChange={handleChange}
                style={{ flex: 1 }}
              />
              <span className="slider-value">{formData.fontSize}px</span>
            </div>
          </div>

          {/* Color Pickers */}
          <div className="input-grid">
            <div className="color-picker-wrapper">
              <label className="color-picker-label">Text Color</label>
              <input
                type="color"
                id="textColor"
                value={formData.textColor}
                onChange={handleChange}
              />
            </div>
            <div className="color-picker-wrapper">
              <label className="color-picker-label">Muted Color</label>
              <input
                type="color"
                id="mutedColor"
                value={formData.mutedColor}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>

        {/* SECTION 5: CUSTOM FIELDS */}
        <div className="form-section">
          <div className="form-section-title">
            <span>Custom Fields</span>
            <button
              type="button"
              className="add-custom-field-btn"
              onClick={handleAddCustomField}
              title="Add custom field"
            >
              <Plus size={16} /> Add Field
            </button>
          </div>

          {formData.customFields.map(field => (
            <div key={field.id} className="custom-field-row">
              <input
                type="text"
                className="custom-field-label-input"
                placeholder="Label (e.g., LinkedIn)"
                value={field.label}
                onChange={(e) => handleCustomFieldChange(field.id, 'label', e.target.value)}
              />
              <input
                type="text"
                className="custom-field-value-input"
                placeholder="Value"
                value={field.value}
                onChange={(e) => handleCustomFieldChange(field.id, 'value', e.target.value)}
              />
              <button
                type="button"
                className="remove-custom-field-btn"
                onClick={() => handleRemoveCustomField(field.id)}
                title="Remove field"
              >
                <X size={18} />
              </button>
            </div>
          ))}
        </div>

      </form>
    </section>
  )
}

export default SignatureForm
