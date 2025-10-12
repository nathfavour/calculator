import { AppBar, Fab, IconButton, Toolbar, styled } from "@mui/material";
import { Add, MoreVert, Search } from "@mui/icons-material";

const StyledFab = styled(Fab)({
    position: 'absolute',
    zIndex: 1,
    top: -30,
    left: 0,
    right: 0,
    margin: '0 auto',
});

const BottomBar: React.FC = () => {
    const handleSearchClick = () => {
        alert('Search functionality not yet implemented.');
    };

    const handleAddClick = () => {
        alert('Add functionality not yet implemented.');
    };

    const handleMoreClick = () => {
        alert('More options not yet implemented.');
    };

    return (
        <AppBar position="fixed" color="primary" sx={{ top: 'auto', bottom: 0, display: { xs: 'block', sm: 'none' } }}>
            <Toolbar>
                <IconButton color="inherit" aria-label="open drawer" onClick={handleSearchClick}>
                    <Search />
                </IconButton>
                <StyledFab color="secondary" aria-label="add" onClick={handleAddClick}>
                    <Add />
                </StyledFab>
                <IconButton color="inherit" onClick={handleMoreClick}>
                    <MoreVert />
                </IconButton>
            </Toolbar>
        </AppBar>
    );
};

export default BottomBar;
