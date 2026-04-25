import { useMemo, useState, useRef, useEffect } from 'react'
import { Bell, Bookmark, Camera, ChevronRight, Clock, LogOut, MapPin, X, Check, Trash2 } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Footer from '../components/Footer.jsx'
import Navbar from '../components/Navbar.jsx'
import { useAppContext } from '../context/AppContext.jsx'

const demoJoinedActivities = [
  { id: 'demo-bike', title: 'Bike Ride', location: 'Chinchwad, Pune', date: 'Mar 22, 2026', time: '6:00 AM', image: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=100' },
  { id: 'demo-trek', title: 'Trek', location: 'Sinhagad Fort', date: 'Mar 30, 2026', time: '6:00 AM', image: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=100' },
]
const demoHostedActivities = [
  { id: 'demo-hosted-cycling', title: 'Cycling', location: 'Chinchwad', date: 'Mar 30, 2026', time: '8:00 AM', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=100' },
]

function Profile() {
  const navigate = useNavigate()
  const { joinedActivities, hostedActivities, currentUser, setCurrentUser, setIsLoggedIn, updateProfile } = useAppContext()
  const photoInputRef = useRef(null)

  // Editable state
  const [phone, setPhone] = useState('+91 - 1234567890')
  const [emailVal, setEmailVal] = useState(currentUser?.email || 'example@gmail.com')
  const [editingPhone, setEditingPhone] = useState(false)
  const [editingEmail, setEditingEmail] = useState(false)

  const [firstNameVal, setFirstNameVal] = useState(currentUser?.name?.split(' ')?.[0] || 'ABC')
  const [lastNameVal, setLastNameVal] = useState(currentUser?.name?.split(' ')?.[1] || 'XYZ')
  const [editingName, setEditingName] = useState(false)
  const [birthday, setBirthday] = useState('')
  const [identity, setIdentity] = useState('Men')
  const [married, setMarried] = useState('')
  const defaultAvatar = 'https://i.pravatar.cc/150?u=rajsharma'
  const [avatarUrl, setAvatarUrl] = useState(currentUser?.photo || defaultAvatar)
  const [hasUnsavedPhoto, setHasUnsavedPhoto] = useState(false)
  const [savingProfile, setSavingProfile] = useState(false)

  // Sync avatarUrl when currentUser loads from the API (after page refresh)
  useEffect(() => {
    if (currentUser?.photo) {
      setAvatarUrl(currentUser.photo)
    }
  }, [currentUser?.photo])

  // Address state
  const [addresses, setAddresses] = useState([])
  const [showAddressForm, setShowAddressForm] = useState(false)
  const [editingAddrIdx, setEditingAddrIdx] = useState(-1)
  const [addrForm, setAddrForm] = useState({ label: 'Home', line1: '', line2: '', city: '', pincode: '' })

  // Toast
  const [toast, setToast] = useState('')
  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(''), 2500) }

  const joinedList = joinedActivities.length > 0 ? joinedActivities : demoJoinedActivities
  const hostedList = hostedActivities.length > 0 ? hostedActivities : demoHostedActivities
  const locationText = useMemo(() => currentUser?.city || 'Chinchwad, Pune', [currentUser])

  const logout = () => { localStorage.removeItem('userId'); setIsLoggedIn(false); setCurrentUser({ name: '', photo: '', city: '' }); navigate('/login') }

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (file.size > 2 * 1024 * 1024) {
      showToast('Image too large! Max 2MB allowed.')
      return
    }
    const reader = new FileReader()
    reader.onload = () => {
      setAvatarUrl(reader.result)
      setHasUnsavedPhoto(true)
      showToast('Photo selected — click Save to apply!')
    }
    reader.readAsDataURL(file)
  }

  const saveProfilePhoto = async () => {
    setSavingProfile(true)
    const res = await updateProfile({ photo: avatarUrl })
    if (res.success) {
      setHasUnsavedPhoto(false)
      showToast('Profile photo saved!')
    } else {
      showToast(res.message || 'Failed to save photo')
    }
    setSavingProfile(false)
  }

  const removeProfilePhoto = async () => {
    setSavingProfile(true)
    const res = await updateProfile({ photo: '' })
    if (res.success) {
      setAvatarUrl(defaultAvatar)
      setHasUnsavedPhoto(false)
      showToast('Profile photo removed!')
    } else {
      showToast(res.message || 'Failed to remove photo')
    }
    setSavingProfile(false)
  }

  const savePhone = () => { setEditingPhone(false); showToast('Mobile number updated!') }
  const saveEmail = async () => {
    const res = await updateProfile({ email: emailVal })
    setEditingEmail(false)
    showToast(res.success ? 'Email updated!' : 'Failed to update email')
  }
  const saveName = async () => {
    const fullName = `${firstNameVal} ${lastNameVal}`.trim()
    const res = await updateProfile({ name: fullName })
    setEditingName(false)
    showToast(res.success ? 'Name updated!' : 'Failed to update name')
  }

  const openNewAddress = () => {
    setAddrForm({ label: 'Home', line1: '', line2: '', city: '', pincode: '' })
    setEditingAddrIdx(-1)
    setShowAddressForm(true)
  }
  const openEditAddress = (idx) => {
    setAddrForm({ ...addresses[idx] })
    setEditingAddrIdx(idx)
    setShowAddressForm(true)
  }
  const removeAddress = (idx) => {
    setAddresses((prev) => prev.filter((_, i) => i !== idx))
    showToast('Address removed!')
  }
  const saveAddress = () => {
    if (!addrForm.line1 || !addrForm.city || !addrForm.pincode) { alert('Please fill Address Line 1, City, and Pincode'); return }
    if (editingAddrIdx >= 0) {
      setAddresses((prev) => prev.map((a, i) => i === editingAddrIdx ? { ...addrForm } : a))
      showToast('Address updated!')
    } else {
      setAddresses((prev) => [...prev, { ...addrForm }])
      showToast('Address added!')
    }
    setShowAddressForm(false)
  }

  const renderActivityItem = (activity, borderClass) => (
    <button key={activity._id || activity.id} className={`bms-activity-mini ${borderClass}`} type="button" onClick={() => navigate(`/activity/${activity._id || activity.id}`)}>
      <img src={activity.image || 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=100&q=80'} alt={activity.title} className="bms-activity-mini-img" />
      <span className="bms-activity-mini-meta">
        <span className="bms-activity-mini-title">{activity.title}</span>
        <span className="bms-activity-mini-row"><MapPin size={10} color="#7CB518" /><span>{activity.location}</span></span>
        <span className="bms-activity-mini-row"><Clock size={10} color="#6b6b6b" /><span>{activity.time}</span></span>
      </span>
    </button>
  )

  const renderToggle = (options, active, onSelect) => (
    <div className="bms-toggle-row">
      {options.map((option) => (
        <button key={option} type="button" className={`bms-toggle-btn${active === option ? ' bms-toggle-active' : ''}`} onClick={() => onSelect(option)}>{option}</button>
      ))}
    </div>
  )

  return (
    <>
      <main className="bms-profile-page">
        <Navbar />
        <div className="bms-profile-content">
          <div className="bms-container">
            <div className="bms-profile-layout">
              {/* Sidebar */}
              <aside className="bms-account-sidebar">
                <h2 className="bms-sidebar-title">My Account</h2>
                <div className="bms-sidebar-section">
                  <p className="bms-sidebar-label">Joined Activities</p>
                  {joinedActivities.length === 0 && <p className="bms-empty-note">No joined activities yet</p>}
                  {joinedList.map((a) => renderActivityItem(a, 'bms-joined-border'))}
                </div>
                <div className="bms-sidebar-section">
                  <p className="bms-sidebar-label">Hosted Activities</p>
                  {hostedList.map((a) => renderActivityItem(a, 'bms-hosted-border'))}
                </div>
                <div className="bms-menu-group">
                  <button className="bms-menu-item" type="button" onClick={() => showToast('No new notifications')}>
                    <span className="bms-menu-left"><Bell size={16} color="#555" /><span>Notifications</span></span>
                    <ChevronRight size={16} color="#aaa" />
                  </button>
                  <button className="bms-menu-item" type="button" onClick={() => showToast('No saved activities yet')}>
                    <span className="bms-menu-left"><Bookmark size={16} color="#555" /><span>Saved Activities</span></span>
                    <ChevronRight size={16} color="#aaa" />
                  </button>
                  <button className="bms-menu-item bms-logout-btn" type="button" onClick={logout}>
                    <span className="bms-menu-left"><LogOut size={16} color="#e74c3c" /><span>Log Out</span></span>
                  </button>
                </div>
              </aside>

              {/* Main Panel */}
              <section className="bms-details-panel">
                <div className="bms-profile-header">
                  <div className="bms-avatar-wrap">
                    <img src={avatarUrl} alt="Profile" className="bms-profile-avatar" />
                    <button className="bms-avatar-camera" type="button" onClick={() => photoInputRef.current?.click()} title="Change photo">
                      <Camera size={14} color="#555" />
                    </button>
                    {currentUser?.photo && (
                      <button className="bms-avatar-remove" type="button" onClick={removeProfilePhoto} disabled={savingProfile} title="Remove photo">
                        <Trash2 size={12} color="#fff" />
                      </button>
                    )}
                    <input ref={photoInputRef} type="file" accept="image/*" hidden onChange={handlePhotoChange} />
                  </div>
                  <div className="bms-profile-meta">
                    <p className="bms-profile-name">{currentUser?.name || 'Raj Sharma'}</p>
                    <p className="bms-profile-location"><MapPin size={14} color="#7CB518" /><span>{locationText}</span></p>
                  </div>
                </div>

                {/* Save Photo Button — only shows when a new photo is selected */}
                {hasUnsavedPhoto && (
                  <div className="bms-save-photo-bar">
                    <p className="bms-save-photo-hint">You have an unsaved profile photo</p>
                    <button className="bms-save-photo-btn" type="button" onClick={saveProfilePhoto} disabled={savingProfile}>
                      {savingProfile ? 'Saving...' : 'Save Profile Photo'}
                    </button>
                  </div>
                )}

                {/* Account Details */}
                <div className="bms-panel-section">
                  <h3 className="bms-panel-heading">Account Details</h3>
                  <div className="bms-grid-two">
                    <div>
                      <div className="bms-label-row">
                        <label className="bms-field-label" style={{ marginBottom: 0 }}>Mobile Number</label>
                        {!editingPhone ? <button className="bms-edit-link" type="button" onClick={() => setEditingPhone(true)}>Edit Number</button>
                          : <button className="bms-edit-link" type="button" onClick={savePhone}><Check size={14} /> Save</button>}
                      </div>
                      <input className={`bms-input${editingPhone ? '' : ' bms-readonly'}`} value={phone} readOnly={!editingPhone} onChange={(e) => setPhone(e.target.value)} />
                    </div>
                    <div>
                      <div className="bms-label-row">
                        <label className="bms-field-label" style={{ marginBottom: 0 }}>Email Address</label>
                        {!editingEmail ? <button className="bms-edit-link" type="button" onClick={() => setEditingEmail(true)}>Edit Email</button>
                          : <button className="bms-edit-link" type="button" onClick={saveEmail}><Check size={14} /> Save</button>}
                      </div>
                      <input className={`bms-input${editingEmail ? '' : ' bms-readonly'}`} value={emailVal} readOnly={!editingEmail} onChange={(e) => setEmailVal(e.target.value)} />
                    </div>
                  </div>
                </div>

                {/* Personal Details */}
                <div className="bms-panel-section">
                  <div className="bms-label-row" style={{ marginBottom: 16 }}>
                    <h3 className="bms-panel-heading" style={{ margin: 0 }}>Personal Details</h3>
                    {!editingName ? <button className="bms-edit-link" type="button" onClick={() => setEditingName(true)}>Edit</button>
                      : <button className="bms-edit-link" type="button" onClick={saveName}><Check size={14} /> Save</button>}
                  </div>
                  <div className="bms-grid-two">
                    <div>
                      <label className="bms-field-label">First Name *</label>
                      <input className={`bms-input${editingName ? '' : ' bms-readonly'}`} value={firstNameVal} readOnly={!editingName} onChange={(e) => setFirstNameVal(e.target.value)} />
                    </div>
                    <div>
                      <label className="bms-field-label">Last Name *</label>
                      <input className={`bms-input${editingName ? '' : ' bms-readonly'}`} value={lastNameVal} readOnly={!editingName} onChange={(e) => setLastNameVal(e.target.value)} />
                    </div>
                  </div>
                  <div className="bms-single-field">
                    <label className="bms-field-label">Birthday *</label>
                    <input className="bms-input" type="date" value={birthday} onChange={(e) => setBirthday(e.target.value)} />
                  </div>
                  <div className="bms-single-field">
                    <label className="bms-field-label">Identity (Optional)</label>
                    {renderToggle(['Men', 'Women'], identity, setIdentity)}
                  </div>
                  <div className="bms-single-field">
                    <label className="bms-field-label">Married? (Optional)</label>
                    {renderToggle(['Yes', 'No'], married, setMarried)}
                  </div>
                </div>

                {/* Address Section */}
                <div className="bms-panel-section">
                  <div className="bms-address-head">
                    <h3 className="bms-panel-heading" style={{ marginBottom: 0 }}>Saved Addresses</h3>
                    <button className="bms-new-address-btn" type="button" onClick={openNewAddress}>+ New Address</button>
                  </div>

                  {addresses.length === 0 && !showAddressForm && (
                    <div className="bms-address-box">
                      <p style={{ margin: 0, fontSize: '0.9rem', color: '#888' }}>No addresses saved yet. Click "+ New Address" to add one.</p>
                    </div>
                  )}

                  {addresses.map((addr, idx) => (
                    <div className="bms-address-box" key={idx} style={{ marginBottom: 12 }}>
                      <p className="bms-addr-label-tag">{addr.label}</p>
                      <p style={{ margin: '4px 0 0', fontSize: '0.9rem', color: '#333' }}>{addr.line1}</p>
                      {addr.line2 && <p style={{ margin: '2px 0 0', fontSize: '0.85rem', color: '#666' }}>{addr.line2}</p>}
                      <p style={{ margin: '2px 0 0', fontSize: '0.85rem', color: '#666' }}>{addr.city} - {addr.pincode}</p>
                      <div className="bms-address-actions">
                        <button className="bms-edit-link" type="button" onClick={() => openEditAddress(idx)}>Edit</button>
                        <button className="bms-edit-link bms-danger-text" type="button" onClick={() => removeAddress(idx)}>Remove</button>
                      </div>
                    </div>
                  ))}

                  {showAddressForm && (
                    <div className="bms-addr-form">
                      <div className="bms-addr-form-header">
                        <h4 style={{ margin: 0 }}>{editingAddrIdx >= 0 ? 'Edit Address' : 'Add New Address'}</h4>
                        <button type="button" className="bms-addr-close" onClick={() => setShowAddressForm(false)}><X size={18} /></button>
                      </div>
                      <div className="bms-addr-form-body">
                        <div>
                          <label className="bms-field-label">Label</label>
                          {renderToggle(['Home', 'Work', 'Other'], addrForm.label, (v) => setAddrForm((p) => ({ ...p, label: v })))}
                        </div>
                        <div>
                          <label className="bms-field-label">Address Line 1 *</label>
                          <input className="bms-input" placeholder="House No, Street Name" value={addrForm.line1} onChange={(e) => setAddrForm((p) => ({ ...p, line1: e.target.value }))} />
                        </div>
                        <div>
                          <label className="bms-field-label">Address Line 2</label>
                          <input className="bms-input" placeholder="Landmark, Area (optional)" value={addrForm.line2} onChange={(e) => setAddrForm((p) => ({ ...p, line2: e.target.value }))} />
                        </div>
                        <div className="bms-grid-two">
                          <div>
                            <label className="bms-field-label">City *</label>
                            <input className="bms-input" placeholder="Pune" value={addrForm.city} onChange={(e) => setAddrForm((p) => ({ ...p, city: e.target.value }))} />
                          </div>
                          <div>
                            <label className="bms-field-label">Pincode *</label>
                            <input className="bms-input" placeholder="411001" value={addrForm.pincode} onChange={(e) => setAddrForm((p) => ({ ...p, pincode: e.target.value }))} />
                          </div>
                        </div>
                        <button className="bms-save-addr-btn" type="button" onClick={saveAddress}>
                          {editingAddrIdx >= 0 ? 'Update Address' : 'Save Address'}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </section>
            </div>
          </div>
        </div>
        <Footer />
      </main>

      {/* Toast */}
      {toast && <div className="bms-toast">{toast}</div>}

      <style>{`
        .bms-profile-page { width:100vw; min-height:100vh; margin:0; padding:0; background:#f5f5f5; display:flex; flex-direction:column; }
        .bms-profile-content { flex:1; padding:40px 0; }
        .bms-container { width:min(100%,1240px); margin:0 auto; padding:0 24px; box-sizing:border-box; }
        .bms-profile-layout { display:flex; gap:24px; align-items:flex-start; }
        .bms-account-sidebar { width:320px; flex-shrink:0; background:#fff; border-radius:8px; padding:24px; box-shadow:0 1px 4px rgba(0,0,0,.05); }
        .bms-sidebar-title { margin:0 0 20px; font-size:1.1rem; font-weight:700; color:#1a1a1a; }
        .bms-sidebar-section { margin-bottom:24px; }
        .bms-sidebar-label { margin:0 0 12px; font-size:.85rem; font-weight:600; color:#777; text-transform:uppercase; letter-spacing:.05em; }
        .bms-empty-note { margin:0; font-size:.85rem; color:#aaa; }
        .bms-activity-mini { width:100%; border-radius:6px; padding:8px; display:flex; gap:12px; align-items:center; margin-bottom:10px; background:#fafafa; cursor:pointer; text-align:left; border:1px solid #e8e8e8; transition:border-color .2s,background .2s; box-sizing:border-box; }
        .bms-activity-mini:hover { background:#f0f0f0; }
        .bms-joined-border { border-left:3px solid #7cb518; }
        .bms-activity-mini-img { width:44px; height:44px; border-radius:4px; object-fit:cover; flex-shrink:0; }
        .bms-activity-mini-meta { display:flex; flex-direction:column; gap:4px; min-width:0; }
        .bms-activity-mini-title { font-size:.85rem; font-weight:600; color:#1a1a1a; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
        .bms-activity-mini-row { display:flex; align-items:center; gap:4px; font-size:.75rem; color:#666; }
        .bms-menu-group { margin-top:32px; border-top:1px solid #eee; padding-top:16px; }
        .bms-menu-item { width:100%; border:none; background:transparent; padding:12px 0; display:flex; justify-content:space-between; align-items:center; cursor:pointer; font-size:.95rem; color:#333; }
        .bms-menu-left { display:flex; align-items:center; gap:12px; }
        .bms-logout-btn { color:#e74c3c; margin-top:8px; }
        .bms-details-panel { flex:1; background:#fff; border-radius:8px; padding:32px; box-shadow:0 1px 4px rgba(0,0,0,.05); }
        .bms-profile-header { display:flex; align-items:center; gap:20px; margin-bottom:40px; padding-bottom:24px; border-bottom:1px solid #eee; }
        .bms-avatar-wrap { position:relative; }
        .bms-profile-avatar { width:80px; height:80px; border-radius:50%; object-fit:cover; border:1px solid #ddd; }
        .bms-avatar-camera { position:absolute; right:0; bottom:0; width:28px; height:28px; border:1px solid #ddd; border-radius:50%; background:#fff; display:flex; align-items:center; justify-content:center; cursor:pointer; box-shadow:0 2px 4px rgba(0,0,0,.1); padding:0; }
        .bms-avatar-remove { position:absolute; left:0; bottom:0; width:24px; height:24px; border:none; border-radius:50%; background:#e74c3c; display:flex; align-items:center; justify-content:center; cursor:pointer; box-shadow:0 2px 4px rgba(0,0,0,.15); padding:0; transition:background .2s; }
        .bms-avatar-remove:hover { background:#c0392b; }
        .bms-avatar-remove:disabled { background:#aaa; cursor:not-allowed; }
        .bms-profile-meta { display:flex; flex-direction:column; gap:6px; }
        .bms-profile-name { margin:0; font-size:1.4rem; font-weight:700; color:#1a1a1a; }
        .bms-profile-location { margin:0; display:flex; align-items:center; gap:6px; font-size:.9rem; color:#7cb518; font-weight:500; }
        .bms-save-photo-bar { display:flex; align-items:center; justify-content:space-between; background:#f0f8e0; border:1px solid #c5e186; border-radius:8px; padding:12px 20px; margin-bottom:24px; animation:toastIn .3s ease; }
        .bms-save-photo-hint { margin:0; font-size:.85rem; color:#4a7a0a; font-weight:500; }
        .bms-save-photo-btn { border:none; background:#7cb518; color:#fff; border-radius:6px; padding:10px 24px; font-size:.9rem; font-weight:600; cursor:pointer; transition:background .2s; white-space:nowrap; }
        .bms-save-photo-btn:hover { background:#6ba014; }
        .bms-save-photo-btn:disabled { background:#aaa; cursor:not-allowed; }
        .bms-panel-section { margin-bottom:40px; }
        .bms-panel-heading { margin:0 0 20px; font-size:1.1rem; font-weight:600; color:#1a1a1a; }
        .bms-grid-two { display:grid; grid-template-columns:1fr 1fr; gap:24px; }
        .bms-label-row { margin-bottom:8px; display:flex; justify-content:space-between; align-items:center; }
        .bms-field-label { font-size:.85rem; font-weight:600; color:#555; margin-bottom:8px; display:block; }
        .bms-edit-link { border:none; background:transparent; color:#7cb518; font-size:.85rem; font-weight:500; cursor:pointer; padding:0; display:inline-flex; align-items:center; gap:4px; }
        .bms-input { width:100%; border:1px solid #d0d0d0; border-radius:6px; padding:12px; font-size:.95rem; color:#1a1a1a; box-sizing:border-box; transition:border-color .2s; }
        .bms-input:focus { outline:none; border-color:#7cb518; }
        .bms-readonly { background:#fafafa; color:#666; }
        .bms-single-field { margin-top:24px; }
        .bms-toggle-row { display:flex; gap:12px; }
        .bms-toggle-btn { border:1px solid #d0d0d0; border-radius:20px; padding:8px 24px; font-size:.9rem; color:#333; background:#fff; cursor:pointer; transition:all .2s; }
        .bms-toggle-active { background:#7cb518; color:#fff; border-color:#7cb518; }
        .bms-address-head { display:flex; justify-content:space-between; align-items:center; margin-bottom:20px; }
        .bms-new-address-btn { border:none; background:#7cb518; color:#fff; border-radius:6px; padding:8px 16px; font-size:.85rem; font-weight:600; cursor:pointer; transition:background .2s; }
        .bms-new-address-btn:hover { background:#6ba014; }
        .bms-address-box { border:1px solid #e8e8e8; border-radius:8px; padding:20px; background:#fafafa; position:relative; min-height:60px; }
        .bms-addr-label-tag { margin:0; font-size:.8rem; font-weight:700; color:#7cb518; text-transform:uppercase; letter-spacing:.04em; }
        .bms-address-actions { position:absolute; right:16px; top:16px; display:flex; gap:16px; }
        .bms-danger-text { color:#e74c3c !important; }
        .bms-addr-form { border:1px solid #7cb518; border-radius:8px; padding:0; background:#fff; margin-top:16px; overflow:hidden; }
        .bms-addr-form-header { display:flex; justify-content:space-between; align-items:center; padding:16px 20px; background:#f0f8e0; border-bottom:1px solid #e0e0e0; }
        .bms-addr-close { border:none; background:transparent; cursor:pointer; padding:0; display:flex; color:#666; }
        .bms-addr-form-body { padding:20px; display:flex; flex-direction:column; gap:16px; }
        .bms-save-addr-btn { width:100%; border:none; background:#7cb518; color:#fff; border-radius:6px; padding:12px; font-size:1rem; font-weight:600; cursor:pointer; transition:background .2s; margin-top:8px; }
        .bms-save-addr-btn:hover { background:#6ba014; }
        .bms-toast { position:fixed; bottom:30px; left:50%; transform:translateX(-50%); background:#333; color:#fff; padding:12px 28px; border-radius:8px; font-size:.9rem; z-index:9999; box-shadow:0 4px 12px rgba(0,0,0,.2); animation:toastIn .3s ease; }
        @keyframes toastIn { from{opacity:0;transform:translateX(-50%) translateY(20px)} to{opacity:1;transform:translateX(-50%) translateY(0)} }
        @media(max-width:900px){ .bms-profile-layout{flex-direction:column;} .bms-account-sidebar{width:100%;} }
        @media(max-width:600px){ .bms-grid-two{grid-template-columns:1fr;} .bms-details-panel{padding:20px;} }
      `}</style>
    </>
  )
}

export default Profile
