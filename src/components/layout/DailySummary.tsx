import React from 'react';
import { Box, Card, CardContent, Grid, Typography } from '@mui/material';
import { Transaction } from '../../types';
import { financialCalculations } from '../../utils/financialCalculations';
import { formatAmount } from '../../utils/format';

interface DailySummaryProps {
    dailyTransactions: Transaction[];
    // columns: number;
}
const DailySummary: React.FC<DailySummaryProps> = ({ 
    dailyTransactions,
    // columns 
    }) => {
    const { income, expense, balance } = financialCalculations(dailyTransactions);
    // const isThreeColumnsLayout = columns === 3;
    return (
        <Box>
            <Grid spacing={2}>
                {/* 収入 */}
                <Grid display={"flex"}>
                    <Card
                        sx={{ bgcolor: (theme) => theme.palette.grey[100], flexGrow: 1 }}
                    >
                        <CardContent>
                            <Typography variant="body2" noWrap textAlign="center">
                                収入
                            </Typography>
                            <Typography
                                textAlign="right"
                                fontWeight="fontWeightBold"
                                sx={{
                                    wordBreak: "break-all",
                                    color: (theme) => theme.palette.incomeColor.main
                                }}
                            >
                                ¥{formatAmount(income)}
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
                {/* 支出 */}
                <Grid display={"flex"}>
                    <Card
                        sx={{ bgcolor: (theme) => theme.palette.grey[100], flexGrow: 1 }}
                    >
                        <CardContent>
                            <Typography variant="body2" noWrap textAlign="center">
                                支出
                            </Typography>
                            <Typography
                                textAlign="right"
                                fontWeight="fontWeightBold"
                                sx={{
                                    wordBreak: "break-all",
                                    color: (theme) => theme.palette.expenseColor.main
                                }}
                            >
                                ¥{formatAmount(expense)}
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
                {/* 残高 */}
                <Grid display={"flex"}>
                    <Card
                        sx={{ bgcolor: (theme) => theme.palette.grey[100], flexGrow: 1 }}
                    >
                        <CardContent>
                            <Typography variant="body2" noWrap textAlign="center">
                                残高
                            </Typography>
                            <Typography
                                textAlign="right"
                                fontWeight="fontWeightBold"
                                sx={{
                                    wordBreak: "break-all",
                                    color: balance >= 0 ? (theme) => theme.palette.balanceColor.main : (theme) => theme.palette.error.main
                                }}
                            >
                                ¥{formatAmount(balance)}
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>
        </Box>
    );
}
export default DailySummary;