import { useSession, signIn, signOut } from "next-auth/react"
import Nav from "./Nav";
import { useState } from "react";
import Logo from "./Logo";


export default function Layout({ children }) {
    const [showNav, setShowNav] = useState(false);

    const { data: session } = useSession();
    if (!session) {
        return (
            <div className="bg-onyx w-screen h-screen flex items-center justify-center">
                <div className="text-center">
                    <div className="mb-8">
                        <h1 className="text-ivory text-3xl font-bold mb-2">Ecommerce Admin</h1>
                        <p className="text-warmGray">Painel de gerenciamento</p>
                    </div>
                    <button onClick={() => signIn('google')} className="bg-ivory text-charcoal px-6 py-3 rounded-lg font-medium hover:bg-sand transition-colors flex items-center gap-2 mx-auto">
                        <svg className="w-5 h-5" viewBox="0 0 24 24">
                            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"/>
                            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                        </svg>
                        Login com Google
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-sidebar min-h-screen">
            <div className="md:hidden flex items-center p-4 text-ivory">
                <button onClick={() => setShowNav(true)}>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                    </svg>
                </button>
                <div className="flex grow justify-center">
                    <Logo />
                </div>
            </div>
            <div className="flex">
                <Nav show={showNav} />
                <div className="bg-ivory flex-grow m-2 rounded-xl p-6 md:ml-0 min-h-[calc(100vh-1rem)]">
                    {children}
                </div>
            </div>
        </div>

    );
}
