import React from 'react';

export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-[#0d1117]">
      <style>{`
        :root {
          --background: 222.2 84% 4.9%;
          --foreground: 210 40% 98%;
          --card: 222.2 84% 4.9%;
          --card-foreground: 210 40% 98%;
          --popover: 222.2 84% 4.9%;
          --popover-foreground: 210 40% 98%;
          --primary: 142.1 76.2% 36.3%;
          --primary-foreground: 355.7 100% 97.3%;
          --secondary: 217.2 32.6% 17.5%;
          --secondary-foreground: 210 40% 98%;
          --muted: 217.2 32.6% 17.5%;
          --muted-foreground: 215 20.2% 65.1%;
          --accent: 217.2 32.6% 17.5%;
          --accent-foreground: 210 40% 98%;
          --destructive: 0 62.8% 30.6%;
          --destructive-foreground: 210 40% 98%;
          --border: 217.2 32.6% 17.5%;
          --input: 217.2 32.6% 17.5%;
          --ring: 142.1 76.2% 36.3%;
        }
        
        body {
          background-color: #0d1117;
          color: #c9d1d9;
        }
        
        /* Custom scrollbar */
        ::-webkit-scrollbar {
          width: 8px;
          height: 8px;
        }
        
        ::-webkit-scrollbar-track {
          background: #161b22;
        }
        
        ::-webkit-scrollbar-thumb {
          background: #30363d;
          border-radius: 4px;
        }
        
        ::-webkit-scrollbar-thumb:hover {
          background: #484f58;
        }
        
        /* Focus styles for accessibility */
        *:focus-visible {
          outline: 2px solid #58a6ff;
          outline-offset: 2px;
        }
      `}</style>
      {children}
    </div>
  );
}