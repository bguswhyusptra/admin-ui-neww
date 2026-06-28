import React from 'react'
import Logo from "../Logo";

function AuthLayout(props) {
    const {children} = props;

  return (
    <>
      <main className="min-h-screen bg-special-mainBg flex justify-center items-center">
        {/* centered card */}
        <div className="w-full" style={{ padding: 24 }}>
          <div
            className="w-full bg-gray-50 rounded-lg mx-auto"
            style={{
              padding: 24,
              boxShadow: '0 8px 24px rgba(0,0,0,0.08)',
              maxHeight: '80vh',
              overflow: 'auto',
              maxWidth: 380,
              margin: '0 auto',
            }}
          >
            <div className="mb-6 flex justify-center" style={{ marginTop: 6 }}>
              <Logo />
            </div>

            {children}
          </div>
        </div>
      </main>
    </>
  );
}

export default AuthLayout;