import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, LogOut, ChevronLeft, ChevronRight, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

export default function Header({ 
  year, 
  onYearChange, 
  onLogout, 
  userEmail,
  searchQuery,
  onSearchChange 
}) {
  const [showLogoutDialog, setShowLogoutDialog] = useState(false);

  return (
    <>
      <header className="bg-[#161b22] border-b border-[#30363d] sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-green-500 to-green-700 rounded-lg">
                <Github className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-bold text-white hidden sm:block">Git Tasks</h1>
            </div>

            {/* Year Selector */}
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onYearChange(year - 1)}
                className="text-slate-400 hover:text-white hover:bg-[#21262d]"
                aria-label="Ano anterior"
              >
                <ChevronLeft className="w-5 h-5" />
              </Button>
              
              <motion.span
                key={year}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-white font-semibold text-lg min-w-[60px] text-center"
              >
                {year}
              </motion.span>
              
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onYearChange(year + 1)}
                className="text-slate-400 hover:text-white hover:bg-[#21262d]"
                aria-label="Próximo ano"
              >
                <ChevronRight className="w-5 h-5" />
              </Button>
            </div>

            {/* Search & User */}
            <div className="flex items-center gap-3">
              {/* Search */}
              <div className="relative hidden md:block">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <Input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Buscar tarefas..."
                  className="w-64 pl-10 bg-[#0d1117] border-[#30363d] text-white placeholder:text-slate-600 focus:ring-green-500"
                />
              </div>

              {/* User menu */}
              <div className="flex items-center gap-2">
                <span className="text-sm text-slate-500 hidden sm:block">{userEmail}</span>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setShowLogoutDialog(true)}
                  className="text-slate-400 hover:text-slate-800 hover:bg-[#3c3c40]"
                  aria-label="Sair"
                >
                  <LogOut className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Mobile search */}
          <div className="mt-3 md:hidden">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <Input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Buscar tarefas..."
                className="w-full pl-10 bg-[#0d1117] border-[#30363d] text-white placeholder:text-slate-600"
              />
            </div>
          </div>
        </div>
      </header>

      {/* Logout confirmation dialog */}
      <Dialog open={showLogoutDialog} onOpenChange={setShowLogoutDialog}>
        <DialogContent style={{
            backgroundColor: '#010620a1',
            border: '0px solid #30363d',
            color: '#eaecf7a1',
            borderRadius: '10px',
            maxWidth: '60vh'
        }}>
          <DialogHeader>
            <DialogTitle style={{ color: 'white' }}>Sair da conta</DialogTitle>
            <DialogDescription style={{ color: 'white' }}>
              Tem certeza que deseja sair da sua conta?
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button style={{ 
                color: 'white'
            }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#f8f8f8fd', e.currentTarget.style.color = 'black')} // hover simulado
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#062a7702')}
                variant="ghost"
                onClick={() => setShowLogoutDialog(false)}
            >
              Cancelar
            </Button>
            <Button
              onClick={() => {
                setShowLogoutDialog(false);
                onLogout();
              }}
            style={{
                backgroundColor: '#062a7702', 
                // equivalente ao bg-blue-200
            }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#c50a0afd')} // hover simulado
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#062a7702')}
            >
              Sair
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}