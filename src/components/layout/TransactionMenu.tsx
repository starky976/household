import {
  Box,
  Button,
  Card,
  CardActionArea,
  CardContent,
  Drawer,
  Icon,
  List,
  ListItem,
  Stack,
  Typography,
} from "@mui/material";
import Grid from '@mui/material/Grid';
import React from "react";
//アイコン
import NotesIcon from "@mui/icons-material/Notes";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import FastfoodIcon from "@mui/icons-material/Fastfood";
import { Transaction } from "../../types";
import { formatAmount } from "../../utils/format";
import DailySummary from "./DailySummary";
import IconComponents from "../common/IconComponents";

interface TransactionMenuProps {
  dailyTransactions: Transaction[];
  cureentDay: string;
}
const TransactionMenu: React.FC<TransactionMenuProps> = ({ dailyTransactions, cureentDay }) => {
  const menuDrawerWidth = 320;
  return (
    <Drawer
      sx={{
        width: menuDrawerWidth,
        "& .MuiDrawer-paper": {
          width: menuDrawerWidth,
          boxSizing: "border-box",
          p: 2,
          top: 64,
          height: `calc(100% - 64px)`,
        },
      }}
      variant={"permanent"}
      anchor={"right"}
    >
      <Stack sx={{ height: "100%" }} spacing={2}>
        <Typography fontWeight={"fontWeightBold"}>日時： {cureentDay}</Typography>
        <DailySummary dailyTransactions={dailyTransactions}></DailySummary>
        {/* 内訳タイトル&内訳追加ボタン */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            p: 1,
          }}
        >
          {/* 左側のメモアイコンとテキスト */}
          <Box display="flex" alignItems="center">
            <NotesIcon sx={{ mr: 1 }} />
            <Typography variant="body1">内訳</Typography>
          </Box>
          {/* 右側の追加ボタン */}
          <Button startIcon={<AddCircleIcon />} color="primary">
            内訳を追加
          </Button>
        </Box>
        <Box sx={{ flexGrow: 1, overflowY: "auto" }}>
          <List aria-label="取引履歴">
            <Stack spacing={2}>
              {/* 取引履歴のリストアイテムの例 */}
              {dailyTransactions.map((transaction) => (
                <ListItem disablePadding>
                  <Card
                    sx={{
                      width: "100%",
                      backgroundColor: (theme) =>
                        theme.palette.expenseColor.light,
                    }}
                  >
                    <CardActionArea>
                      <CardContent>
                        <Grid
                          container
                          spacing={1}
                          alignItems="center"
                          wrap="wrap"
                        >
                          <Grid >
                            {/* icon */}
                            {IconComponents[transaction.category]}
                          </Grid>
                          <Grid >
                            <Typography
                              variant="caption"
                              display="block"
                              gutterBottom
                            >
                              {transaction.category}
                            </Typography>
                          </Grid>
                          <Grid>
                            <Typography variant="body2" gutterBottom>
                              {transaction.content}
                            </Typography>
                          </Grid>
                          <Grid >
                            <Typography
                              gutterBottom
                              textAlign={"right"}
                              color="text.secondary"
                              sx={{
                                wordBreak: "break-all",
                              }}
                            >
                              ¥{formatAmount(transaction.amount)}
                            </Typography>
                          </Grid>
                        </Grid>
                      </CardContent>
                    </CardActionArea>
                  </Card>
                </ListItem>
              ))}
            </Stack>
          </List>
        </Box>
      </Stack>
    </Drawer>
  );
};
export default TransactionMenu;
