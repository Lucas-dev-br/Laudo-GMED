import React, { useState } from 'react'
import { useForm, Head } from '@inertiajs/react'
import { Eye, EyeOff } from 'lucide-react'

export default function Login() {
  const [showPassword, setShowPassword] = useState(false)
  const [isChecked, setIsChecked] = useState(false)

  const { data, setData, post, processing, errors } = useForm({
    email: '',
    password: '',
    remember: false,
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, type, value, checked } = e.target
    setData(name, type === 'checkbox' ? checked : value)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    post('/login')
  }

  return (
    <>
      <Head title="Login" />
      <div className="relative p-6 bg-white z-1 dark:bg-gray-900 sm:p-0">
        <div className="relative flex lg:flex-row w-full h-screen justify-center flex-col dark:bg-gray-900 sm:p-0">
          {/* Form Section */}
          <div className="flex flex-col flex-1 lg:w-1/2 w-full">
            <div className="w-full max-w-md sm:pt-10 mx-auto mb-5"></div>
            <div className="flex flex-col justify-center flex-1 w-full max-w-md mx-auto">
              <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl p-8 shadow-2xl border border-gray-100 dark:border-gray-700">
                <div className="mb-5 sm:mb-8 flex items-center justify-center">
                  <div className="flex flex-col items-center justify-center max-w-xs">
                    <img
                      width={231}
                      height={48}
                      src="/assets/images/clinica_logo.png"
                      alt="Logo"
                      style={{ borderRadius: 999 }}
                    />
                    <div className="mt-4 text-center">
                      <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 bg-clip-text text-transparent">
                        SISTEMAS DE LAUDOS
                      </h1>
                      <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mt-2 rounded-full"></div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-2 font-medium">
                        Plataforma de Gestão Médica
                      </p>
                    </div>
                  </div>
                </div>

                <form onSubmit={handleSubmit}>
                  <div className="space-y-6">
                    {/* Erros */}
                    {Object.values(errors).length > 0 && (
                      <div className="bg-red-100 text-red-700 px-4 py-3 rounded-md text-sm">
                        <ul className="list-disc pl-4 space-y-1">
                          {Object.values(errors).map((error, i) => (
                            <li key={i}>{error}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Chave de acesso <span className="text-red-500">*</span>
                      </label>
                      <input
                        name="email"
                        type="text"
                        value={data.email}
                        onChange={handleChange}
                        placeholder="Digite sua chave de acesso"
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:text-white dark:placeholder-gray-400 transition-all duration-200 shadow-sm hover:shadow-md focus:shadow-lg"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Senha <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <input
                          name="password"
                          type={showPassword ? 'text' : 'password'}
                          value={data.password}
                          onChange={handleChange}
                          placeholder="Digite sua senha"
                          className="w-full px-4 py-3 pr-12 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:text-white dark:placeholder-gray-400 transition-all duration-200 shadow-sm hover:shadow-md focus:shadow-lg"
                          required
                        />
                        <span
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute z-30 -translate-y-1/2 cursor-pointer right-4 top-1/2"
                        >
                          {showPassword ? (
                            <Eye className="fill-gray-500 dark:fill-gray-400 size-5" />
                          ) : (
                            <EyeOff className="fill-gray-500 dark:fill-gray-400 size-5" />
                          )}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          name="remember"
                          checked={data.remember}
                          onChange={handleChange}
                          className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded transition-all duration-200"
                        />
                        <span className="block font-medium text-gray-700 text-sm dark:text-gray-400">
                          Lembrar conta
                        </span>
                      </div>
                      <a
                        href="/reset-password"
                        className="text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400 font-medium transition-colors duration-200 hover:underline"
                      >
                        Esqueceu a senha?
                      </a>
                    </div>

                    <div>
                      <button
                        type="submit"
                        disabled={processing}
                        className="w-full inline-flex items-center justify-center font-semibold gap-2 rounded-xl transition-all duration-200 px-4 py-3 text-sm bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg hover:shadow-xl hover:from-blue-700 hover:to-purple-700 transform hover:scale-[1.02] active:scale-[0.98]"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"
                          />
                        </svg>
                        {processing ? 'Entrando...' : 'Entrar'}
                      </button>
                    </div>
                  </div>
                </form>

                <div className="text-center text-gray-500 dark:text-gray-400 mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex items-center justify-center gap-2">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                    </svg>
                    <span className="text-sm font-medium">© 2017–2024 Sistemas de Laudos</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Background Image */}
          <div
            className="lg:w-1/2 w-full h-full bg-gray-900 dark:bg-white/5 lg:grid items-center hidden"
            style={{
              backgroundImage: 'url(/assets/images/background-login.jpg)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              opacity: 0.5,
              backgroundColor: '#000',
            }}
          />
        </div>
      </div>
    </>
  )
}
