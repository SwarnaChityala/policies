import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './pages/Layout'
import Home from './pages/Home'
import PrivacyPolicy from './components/policies/PrivacyPolicy'
import AccountDeletionPolicy from './components/policies/AccountDeletionPolicy'
import NursePrivacyPolicy from './components/policies/NursePrivacyPolicy'
import NurseAccountDeletionPolicy from './components/policies/NurseAccountDeletionPolicy'
import UserAppSupport from './components/support/UserAppSupport'
import NurseAppSupport from './components/support/NurseAppSupport'
import './styles/App.css'

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="privacy-policy" element={<PrivacyPolicy />} />
          <Route path="account-deletion-policy" element={<AccountDeletionPolicy />} />
          <Route path="nurse-privacy-policy" element={<NursePrivacyPolicy />} />
          <Route path="nurse-account-deletion-policy" element={<NurseAccountDeletionPolicy />} />
          <Route path="user-support" element={<UserAppSupport />} />
          <Route path="nurse-support" element={<NurseAppSupport />} />
        </Route>
      </Routes>
    </div>
  )
}

export default App