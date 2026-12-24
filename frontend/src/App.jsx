import { useState } from 'react';

import { WallpaperProvider } from './context/WallpaperContext';
import { ThemeProvider } from './context/ThemeContext';
import { Navigate, Routes, Route } from 'react-router';
import ChatPage from './pages/ChatPage';
import AuthPage from './pages/AuthPage';
import { useAuth } from '@clerk/react';
import PageLoader from './components/auth/PageLoader';

function App() {
	const { isSignedIn, isLoaded } = useAuth();

	//todo: make this a better comp

	if (!isLoaded) return <PageLoader />;

	return (
		<ThemeProvider>
			<WallpaperProvider>
				<Routes>
					<Route
						path="/"
						element={
							isSignedIn ? <ChatPage /> : <Navigate to={'/auth'} replace />
						}
					/>
					<Route
						path="/auth"
						element={!isSignedIn ? <AuthPage /> : <Navigate to={'/'} replace />}
					/>
				</Routes>
			</WallpaperProvider>
		</ThemeProvider>
	);
}

export default App;
