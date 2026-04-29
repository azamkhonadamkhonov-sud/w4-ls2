import React, { useState } from 'react';
import { Menu, MenuItem, Fade, Drawer, IconButton, Divider, Collapse, Button } from '@mui/material';
import { ChevronDown, Menu as MenuIcon, X, Phone, ChevronUp } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link, useNavigate } from 'react-router-dom'; 
import TextField from '@mui/material/TextField';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';

export default function Header() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();

  const [anchorEl, setAnchorEl] = useState(null);
  const openMenu = Boolean(anchorEl);

  const [mobileOpen, setMobileOpen] = useState(false);
  const [buyExpanded, setBuyExpanded] = useState(true);

  const handleClick = (event) => setAnchorEl(event.currentTarget);
  const handleClose = () => setAnchorEl(null);
  const toggleDrawer = (open) => () => setMobileOpen(open);

  const [open ,setOpen]=useState(false)

  const goToHome = () => {
    navigate("/servis");
    handleClose();
  };

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };


  
  return (
    <>
    <Dialog open={open} onClose={()=> setOpen(false)}>
        <DialogTitle sx={{textAlign:"center",fontSize:"30px"}}>Leave your contacts</DialogTitle>
        <DialogContent>
          <DialogContentText sx={{textAlign:"center"}}>
            we will contact you within three hoursx
          </DialogContentText>
            <TextField
              autoFocus
              required
              margin="dense"
              id="name"
              name="Name"
              label="Name"
              type="email"
              fullWidth
              variant="standard"
            />
            <TextField
              autoFocus
              required
              margin="dense"
              id="name"
              name="email"
              label="Email "
              type="email"
              fullWidth
              variant="standard"
            />
        </DialogContent>
        <DialogActions sx={{textAlign:"center",margin:"auto"}}>
          <Button onClick={()=> setOpen(false)} sx={{bgcolor:"#FCD54C",color:"black",fontSize:"20px"}}>Send</Button>
        </DialogActions>
      </Dialog>
    <header className="bg-[#1E1E1E] text-white px-4 md:px-6 py-4 flex items-center justify-between border-b border-gray-700 sticky top-0 z-50">
      
      <div className="flex items-center space-x-2 cursor-pointer" onClick={() => navigate('/')}>
        <div className="border-l-2 border-t-2 border-yellow-500 p-1">
          <h1 className="text-xl font-bold tracking-wider leading-none">DubaiRealty</h1>
          <p className="text-[10px] uppercase text-gray-400 mt-1">Real Estate</p>
        </div>
      </div>

      <nav className="hidden lg:flex items-center space-x-8 text-sm font-medium">
        <div>
          <button
            onClick={handleClick}
            className="flex items-center hover:text-yellow-500 transition-colors uppercase tracking-widest border-b-2 border-yellow-500 pb-1"
            >
            {t('buy')} <ChevronDown size={16} className="ml-1" />
          </button>
          
          <Menu
            anchorEl={anchorEl}
            open={openMenu}
            onClose={handleClose}
            TransitionComponent={Fade}
            PaperProps={{
              style: { backgroundColor: '#2A2A2A', color: 'white', marginTop: '10px', borderRadius: '0px', minWidth: '200px' },
            }}
            >
            <MenuItem onClick={handleClose} className="hover:bg-gray-700 text-sm py-3 border-b border-gray-600">{t('cat1')}</MenuItem>
            <MenuItem onClick={goToHome} className="bg-yellow-500 text-black hover:bg-yellow-600 text-sm py-3 font-bold">
              {t('cat_dubai')}
            </MenuItem>
            <MenuItem onClick={handleClose} className="hover:bg-gray-700 text-sm py-3">{t('cat25')}</MenuItem>
          </Menu>
        </div>

        <Link to="/blog" className="hover:text-yellow-500 transition-colors uppercase tracking-widest">{t('blog')}</Link>
        <Link className="hover:text-yellow-500 transition-colors uppercase tracking-widest">{t('about')}</Link>
        <Link to="/contact" className="hover:text-yellow-500 transition-colors uppercase tracking-widest">{t('contacts')}</Link>
      </nav>

      <div className="hidden md:flex items-center space-x-4 lg:space-x-6">
        <button onClick={()=> setOpen(true)} className="bg-[#F6D050] text-black px-4 lg:px-6 py-2 lg:py-3 text-sm font-bold hover:bg-yellow-400 transition-all uppercase whitespace-nowrap">
           {t('consultation')}
        </button>

        <div className="flex items-center space-x-2 text-sm font-bold">
          <button onClick={() => changeLanguage('en')} className={i18n.language === 'en' ? 'text-yellow-500' : 'text-gray-400'}>EN</button>
          <button onClick={() => changeLanguage('ru')} className={i18n.language === 'ru' ? 'text-yellow-500' : 'text-gray-400'}>RU</button>
        </div>

        <a href="tel:+72126742510" className="text-sm font-medium hover:text-yellow-500 transition-colors whitespace-nowrap">
          +7 (212) 674-25-10
        </a>
      </div>

      <div className="lg:hidden">
        <IconButton onClick={toggleDrawer(true)} color="inherit" className="p-0">
          <MenuIcon size={28} />
        </IconButton>
      </div>

      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={toggleDrawer(false)}
        PaperProps={{
          style: { backgroundColor: '#252525', color: 'white', width: '100%', maxWidth: '320px' },
        }}
        >
        <div className="p-6 flex flex-col h-full">
          <div className="flex justify-between items-start mb-10">
            <div className="border-l-2 border-t-2 border-yellow-500 p-1">
              <h1 className="text-xl font-bold tracking-wider leading-none">DubaiRealty</h1>
              <p className="text-[10px] uppercase text-gray-400 mt-1">Real Estate</p>
            </div>
            <IconButton onClick={toggleDrawer(false)} className="text-white p-0">
              <X size={28} />
            </IconButton>
          </div>

          <div className="flex flex-col space-y-6">
            <div>
              <button 
                onClick={() => setBuyExpanded(!buyExpanded)}
                className="flex items-center text-yellow-500 text-4xl font-bold uppercase w-full justify-between"
                >
                {t('buy')} {buyExpanded ? <ChevronUp size={32} /> : <ChevronDown size={32} />}
              </button>
              
              <Collapse in={buyExpanded} timeout="auto" unmountOnExit>
                <div className="flex flex-col mt-4 space-y-4 pl-4 text-gray-300 text-lg font-medium">
                  <Link to="/" onClick={toggleDrawer(false)} className="hover:text-yellow-500">{t('cat1')}</Link>
                  <Link to="/Servis" onClick={toggleDrawer(false)} className="hover:text-yellow-500">{t('cat_dubai')}</Link>
                  <Link to="/" onClick={toggleDrawer(false)} className="hover:text-yellow-500">{t('cat25')}</Link>
                </div>
              </Collapse>
            </div>
            
            <Link to="/blog" onClick={toggleDrawer(false)} className="text-4xl font-bold uppercase hover:text-yellow-500">{t('blog')}</Link>
            <Link to="/" onClick={toggleDrawer(false)} className="text-4xl font-bold uppercase hover:text-yellow-500">{t('about')}</Link>
            <Link to={'/contact'} onClick={toggleDrawer(false)} className="text-4xl font-bold uppercase hover:text-yellow-500">{t('contact')}</Link>
          </div>

          <div className="mt-auto pt-10 flex flex-col items-center">
            <Divider className="bg-yellow-500 w-full opacity-30 mb-10" />
            <button className="bg-[#F6D050] text-black w-full py-4 text-sm font-bold uppercase hover:bg-yellow-400 mb-8">
               {t('consultation')}
            </button>
            <a href="tel:+72126742510" className="text-xl font-medium mb-10">+7 (212) 674-25-10</a>
            <div className="flex space-x-4 text-sm font-bold">
              <button onClick={() => changeLanguage('en')} className={i18n.language === 'en' ? 'text-yellow-500' : 'text-gray-500'}>EN</button>
              <button onClick={() => changeLanguage('ru')} className={i18n.language === 'ru' ? 'text-yellow-500' : 'text-gray-500'}>RU</button>
            </div>
          </div>
        </div>
      </Drawer>
    </header>
    </>
  );
}