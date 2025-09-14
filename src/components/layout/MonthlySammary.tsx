import { Card, Stack, CardContent, Grid } from '@mui/material';
import React from 'react';
import { AccountBalance, ArrowBack, ArrowDownward, ArrowUpward } from '@mui/icons-material';
import Typography from '@mui/material/Typography';
import theme from '../../theme/theme';
import { Transaction } from '../../types/index';
import { financialCalculations } from '../../utils/financialCalculations';

interface MonthlySummaryProps {
    monthlyTransactions: Transaction[];
}

const MonthlySummary = ({monthlyTransactions}:MonthlySummaryProps) => {
    const {income,expense,balance } = financialCalculations(monthlyTransactions);
    return (
        <Grid container spacing={{ xs: 1, sm: 2 }}>
            <Grid size={4} display={'flex'} flexDirection={'column'} justifyContent={'center'}>
                <Card sx={{
                    bgcolor: (theme) => theme.palette.incomeColor.main,
                    color: (theme) => theme.palette.incomeColor.contrastText,
                    borderRadius: '10px',
                    flexGrow: 1
                }}>
                    <CardContent >
                        <Stack direction={'row'}>
                            <ArrowUpward sx={{ fontSize: '2rem' }} />
                            <Typography >収入</Typography>
                        </Stack>
                        <Typography
                            textAlign={'right'}
                            variant='h5'
                            fontWeight={'fontWeightBold'}
                            sx={{ wordBreak: 'break-word' }}>
                            {income}
                        </Typography>
                    </CardContent>
                </Card>
            </Grid>
            <Grid size={4} display={'flex'} flexDirection={'column'} justifyContent={'center'}>
                <Card sx={{
                    bgcolor: (theme) => theme.palette.expenseColor.main,
                    color: (theme) => theme.palette.expenseColor.contrastText,
                    borderRadius: '10px',
                    flexGrow: 1
                }}>
                    <CardContent >
                        <Stack direction={'row'}>
                            <ArrowDownward sx={{ fontSize: '2rem' }} />
                            <Typography >支出</Typography>
                        </Stack>
                        <Typography
                            textAlign={'right'}
                            variant='h5'
                            fontWeight={'fontWeightBold'}
                            sx={{ wordBreak: 'break-word' }}>
                            {expense}
                        </Typography>
                    </CardContent>
                </Card>
            </Grid>
            <Grid size={4} display={'flex'} flexDirection={'column'} justifyContent={'center'}>
                <Card sx={{
                    bgcolor:(theme) => theme.palette.balanceColor.main,
                    color: (theme) => theme.palette.balanceColor.contrastText,
                    borderRadius: '10px',
                    flexGrow: 1
                }}>
                    <CardContent >
                        <Stack direction={'row'}>
                            <AccountBalance sx={{ fontSize: '2rem' }} />
                            <Typography >残高</Typography>
                        </Stack>
                        <Typography
                            textAlign={'right'}
                            variant='h5'
                            fontWeight={'fontWeightBold'}
                            sx={{ wordBreak: 'break-word' }}>
                            {balance}
                        </Typography>
                    </CardContent>
                </Card>
            </Grid>
        </Grid>
    );
};

export default MonthlySummary;