import React from 'react';
import { RouterProvider } from 'react-router-dom';
import { GlobalProvider } from './context/GlobalContext';
import { InventoryProvider } from './context/InventoryContext';
import { router } from './routes';
import './styles/glass.css';

/**
 * BEBSHA Application
 * Main entry point wrapping everything in GlobalProvider
 */

function App() {
  return (
    <GlobalProvider>
      <InventoryProvider>
        <RouterProvider router={router} />
      </InventoryProvider>
    </GlobalProvider>
  );
}

export default App;
