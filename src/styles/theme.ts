import { createTheme } from '@mui/material/styles';
import type { Theme, ThemeOptions } from '@mui/material/styles';

type ThemeMode = 'light' | 'dark';

export function createMUITheme(mode: ThemeMode): Theme {
  const isDark = mode === 'dark';

  const themeOptions: ThemeOptions = {
    palette: {
      mode,
      primary: {
        main: isDark ? '#60a5fa' : '#1976d2',
        contrastText: isDark ? '#0f172a' : '#ffffff',
      },
      secondary: {
        main: isDark ? '#f59e0b' : '#dc004e',
      },
      background: {
        default: isDark ? '#0f172a' : '#ffffff',
        paper: isDark ? '#1e293b' : '#ffffff',
      },
      text: {
        primary: isDark ? '#f8fafc' : '#1a202c',
        secondary: isDark ? '#cbd5e1' : '#4a5568',
      },
      divider: isDark ? '#334155' : '#e2e8f0',
      error: {
        main: isDark ? '#ef4444' : '#d32f2f',
      },
      warning: {
        main: isDark ? '#f59e0b' : '#ed6c02',
      },
      info: {
        main: isDark ? '#06b6d4' : '#0288d1',
      },
      success: {
        main: isDark ? '#10b981' : '#2e7d32',
      },
    },
    typography: {
      fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
      h1: {
        fontWeight: 700,
        color: isDark ? '#f8fafc' : '#1a202c',
      },
      h2: {
        fontWeight: 600,
        color: isDark ? '#f8fafc' : '#1a202c',
      },
      h3: {
        fontWeight: 600,
        color: isDark ? '#f8fafc' : '#1a202c',
      },
      h4: {
        fontWeight: 500,
        color: isDark ? '#f8fafc' : '#1a202c',
      },
      h5: {
        fontWeight: 500,
        color: isDark ? '#f8fafc' : '#1a202c',
      },
      h6: {
        fontWeight: 500,
        color: isDark ? '#f8fafc' : '#1a202c',
      },
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 8,
            textTransform: 'none',
            fontWeight: 600,
            boxShadow: 'none',
            '&:hover': {
              boxShadow: 'none',
            },
          },
          contained: {
            backgroundColor: isDark ? '#60a5fa' : '#1976d2',
            color: isDark ? '#0f172a' : '#ffffff',
            border: `2px solid ${isDark ? '#60a5fa' : '#1976d2'}`,
            '&:hover': {
              backgroundColor: isDark ? '#3b82f6' : '#1565c0',
              borderColor: isDark ? '#3b82f6' : '#1565c0',
            },
            '&:disabled': {
              backgroundColor: isDark ? '#475569' : '#e0e0e0',
              color: isDark ? '#94a3b8' : '#9e9e9e',
              borderColor: isDark ? '#475569' : '#e0e0e0',
            },
          },
          outlined: {
            borderColor: isDark ? '#60a5fa' : '#1976d2',
            color: isDark ? '#60a5fa' : '#1976d2',
            borderWidth: 2,
            '&:hover': {
              backgroundColor: isDark ? 'rgba(96, 165, 250, 0.1)' : 'rgba(25, 118, 210, 0.04)',
              borderColor: isDark ? '#3b82f6' : '#1565c0',
              borderWidth: 2,
            },
            '&:disabled': {
              borderColor: isDark ? '#475569' : '#e0e0e0',
              color: isDark ? '#94a3b8' : '#9e9e9e',
            },
          },
          text: {
            color: isDark ? '#60a5fa' : '#1976d2',
            '&:hover': {
              backgroundColor: isDark ? 'rgba(96, 165, 250, 0.1)' : 'rgba(25, 118, 210, 0.04)',
            },
            '&:disabled': {
              color: isDark ? '#94a3b8' : '#9e9e9e',
            },
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            backgroundColor: isDark ? '#1e293b' : '#ffffff',
            border: `1px solid ${isDark ? '#334155' : '#e2e8f0'}`,
            borderRadius: 12,
            boxShadow: isDark 
              ? '0 4px 6px -1px rgba(0, 0, 0, 0.3), 0 2px 4px -1px rgba(0, 0, 0, 0.2)'
              : '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
            '&:hover': {
              boxShadow: isDark
                ? '0 10px 15px -3px rgba(0, 0, 0, 0.4), 0 4px 6px -2px rgba(0, 0, 0, 0.3)'
                : '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
              borderColor: isDark ? '#475569' : '#cbd5e0',
            },
          },
        },
      },
      MuiCardContent: {
        styleOverrides: {
          root: {
            color: isDark ? '#f8fafc' : '#1a202c',
            '&:last-child': {
              paddingBottom: 16,
            },
          },
        },
      },
      MuiCardHeader: {
        styleOverrides: {
          title: {
            color: isDark ? '#f8fafc' : '#1a202c',
            fontWeight: 600,
          },
          subheader: {
            color: isDark ? '#cbd5e1' : '#4a5568',
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundColor: isDark ? '#1e293b' : '#ffffff',
            color: isDark ? '#f8fafc' : '#1a202c',
          },
        },
      },
      MuiAppBar: {
        styleOverrides: {
          root: {
            backgroundColor: isDark ? '#0f172a' : '#1976d2',
            color: isDark ? '#f8fafc' : '#ffffff',
            boxShadow: isDark 
              ? '0 4px 6px -1px rgba(0, 0, 0, 0.3)'
              : '0 2px 4px -1px rgba(0, 0, 0, 0.2)',
          },
        },
      },
      MuiTextField: {
        styleOverrides: {
          root: {
            '& .MuiOutlinedInput-root': {
              backgroundColor: isDark ? '#1e293b' : '#ffffff',
              '& fieldset': {
                borderColor: isDark ? '#475569' : '#cbd5e0',
                borderWidth: 2,
              },
              '&:hover fieldset': {
                borderColor: isDark ? '#60a5fa' : '#1976d2',
              },
              '&.Mui-focused fieldset': {
                borderColor: isDark ? '#60a5fa' : '#1976d2',
                borderWidth: 2,
              },
            },
            '& .MuiInputLabel-root': {
              color: isDark ? '#cbd5e1' : '#4a5568',
              '&.Mui-focused': {
                color: isDark ? '#60a5fa' : '#1976d2',
              },
            },
            '& .MuiOutlinedInput-input': {
              color: isDark ? '#f8fafc' : '#1a202c',
            },
          },
        },
      },
    },
  };

  return createTheme(themeOptions);
}

export function getDataGridStyles(mode: ThemeMode) {
  const isDark = mode === 'dark';
  
  return {
    backgroundColor: isDark ? '#1e293b' : '#ffffff',
    border: `1px solid ${isDark ? '#334155' : '#e2e8f0'}`,
    borderRadius: 8,
    '& .MuiDataGrid-cell': {
      borderColor: isDark ? '#334155' : '#e2e8f0',
      color: isDark ? '#f8fafc' : '#1a202c',
    },
    '& .MuiDataGrid-columnHeaders': {
      backgroundColor: isDark ? '#334155' : '#f8fafc',
      borderBottom: `2px solid ${isDark ? '#475569' : '#cbd5e0'}`,
      color: isDark ? '#f8fafc' : '#1a202c',
    },
    '& .MuiDataGrid-columnHeader': {
      fontWeight: 600,
      '&:focus, &:focus-within': {
        outline: `2px solid ${isDark ? '#60a5fa' : '#1976d2'}`,
        outlineOffset: -2,
      },
    },
    '& .MuiDataGrid-row': {
      '&:nth-of-type(even)': {
        backgroundColor: isDark ? '#0f172a' : '#f8fafc',
      },
      '&:hover': {
        backgroundColor: isDark ? '#475569' : '#e2e8f0',
      },
      '&.Mui-selected': {
        backgroundColor: isDark ? 'rgba(96, 165, 250, 0.2)' : 'rgba(25, 118, 210, 0.08)',
        '&:hover': {
          backgroundColor: isDark ? 'rgba(96, 165, 250, 0.3)' : 'rgba(25, 118, 210, 0.12)',
        },
      },
    },
    '& .MuiDataGrid-cell:focus, & .MuiDataGrid-cell:focus-within': {
      outline: `2px solid ${isDark ? '#60a5fa' : '#1976d2'}`,
      outlineOffset: -2,
    },
    '& .MuiDataGrid-columnSeparator': {
      color: isDark ? '#475569' : '#cbd5e0',
    },
    '& .MuiDataGrid-footerContainer': {
      backgroundColor: isDark ? '#334155' : '#f8fafc',
      borderTop: `1px solid ${isDark ? '#475569' : '#cbd5e0'}`,
      color: isDark ? '#f8fafc' : '#1a202c',
    },
    '& .MuiTablePagination-root': {
      color: isDark ? '#f8fafc' : '#1a202c',
    },
    '& .MuiTablePagination-selectIcon': {
      color: isDark ? '#cbd5e1' : '#4a5568',
    },
    '& .MuiDataGrid-filterIcon, & .MuiDataGrid-sortIcon, & .MuiDataGrid-menuIcon': {
      color: isDark ? '#cbd5e1' : '#4a5568',
    },
  };
}