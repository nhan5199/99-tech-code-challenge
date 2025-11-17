// - Add blockchain to WalletBalance
// - create a const var for the switch case blockchain outside to prevent re-creating every render
// - clean-up logic for sortedBalances, i see lhsPriority is not declared so I assume it is the getPriority of blockchain
// - I think the balance.amount <= 0 is not logical, it should show wallet with balance > 0 so i change the condition to balance.amount > 0
// - formattedBalances is calculated based on sortedBalances so I use the useMemo to update value on change without unneccessarily re-calculating
// - set fraction digit for toFixed() (optional)
// - I think rows should be calculated base on formattedBalances instead of sortedBalances (since the property in map function is typeof FormattedWalletBalance)
// - And based on if the data is large, I think the rows should be memoized too (optional)

interface WalletBalance {
  currency: string;
  amount: number;
  blockchain: string;
}
interface FormattedWalletBalance {
  currency: string;
  amount: number;
  formatted: string;
}

const BLOCKCHAIN_PRIORITY : Record<string, number> = {
    'Osmosis':100,
    'Ethereum':50,
    'Arbitrum':30,
    'Zilliqa':20,
    'Neo':20
}

interface Props extends BoxProps {

}

const WalletPage: React.FC<Props> = (props: Props) => {
  const { children, ...rest } = props;
  const balances = useWalletBalances();
  const prices = usePrices();

  const getPriority = (blockchain: any): number => {
	  return BLOCKCHAIN_PRIORITY[blockchain]?? -99;
	}

  const sortedBalances = useMemo(() => {
    return balances.filter((balance: WalletBalance) => 
      getPriority(balance.blockchain) > -99 && balance.amount > 0
      )
    .sort((lhs: WalletBalance, rhs: WalletBalance) => getPriority(rhs.blockchain) - getPriority(lhs.blockchain)
			);
  }, [balances, prices]);

  const formattedBalances = useMemo<FormattedWalletBalance[]>(() => {
    return sortedBalances.map((balance: WalletBalance) => ({
     
      ...balance,
      formatted: balance.amount.toFixed(3)
    }))
  }, [sortedBalances]);

 const rows = useMemo(() => {
  return formattedBalances.map((balance: FormattedWalletBalance, index: number) => {
    const usdValue = prices[balance.currency] * balance.amount;
    return (
      <WalletRow
        className={classes.row}
        key={index}
        amount={balance.amount}
        usdValue={usdValue}
        formattedAmount={balance.formatted}
      />
    );
  });
}, [formattedBalances]);

  return (
    <div {...rest}>
      {rows}
    </div>
  )
}