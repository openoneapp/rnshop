'use client'; 

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { Bar, ComposedChart, XAxis, YAxis, CartesianGrid, Legend, Line } from 'recharts';

interface ChartData {
  period: string;
  Credit: number;
  Debit: number;
}

interface AnalysisChartProps {
    data: ChartData[];
    baseCurrency: string;
}

// 🎨 Define the visual configuration and colors for the chart
const chartConfig = {
  Credit: {
    label: 'Credit (Inflow)',
    color: 'hsl(142 71.8% 50.4%)', // Green
  },
  Debit: {
    label: 'Debit (Outflow)',
    color: 'hsl(0 84.2% 60.2%)', // Red
  },
  NetBalance: {
    label: 'Net Change',
    color: 'hsl(217.2 91.2% 59.8%)', // Blue
  }
};

export function AccountAnalysisChart({ data, baseCurrency }: AnalysisChartProps) {
  
  // Prepare data by calculating the NetBalance for the line overlay
  const processedData = data.map(item => ({
    ...item,
    NetBalance: item.Credit - item.Debit,
  }));
  console.log("Processed Data:", processedData); // Debugging line

  const formatter = (value: number | string | (number | string)[]) => {
    if (Array.isArray(value)) {
      return value.map((v) =>
        new Intl.NumberFormat("en-US", {
          style: "currency",
          currency: baseCurrency,
          minimumFractionDigits: 0,
          notation: "compact",
        }).format(Number(v))
      ).join(", ");
    }
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: baseCurrency,
      minimumFractionDigits: 0,
      notation: "compact",
    }).format(Number(value));
  };

  console.log("Format label:", formatter(400000)); // Debugging line

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle>Total Credit vs. Debit Comparison</CardTitle>
        <p className="text-sm text-muted-foreground">
          Amounts are normalized and shown in **{baseCurrency}**.
        </p>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="min-h-[300px] max-h-[300px]  w-full">
          <ComposedChart data={processedData} margin={{ top: 20, right: 20, left: 20, bottom: 5 }}>
            <CartesianGrid vertical={true} strokeDasharray="3 3" />
            <XAxis dataKey="period" tickLine={true} axisLine={true} />
            <YAxis tickFormatter={formatter} />
            
            {/* 💡 Custom Tooltip to show details */}
            <ChartTooltip 
              cursor={true} 
              content={<ChartTooltipContent formatter={formatter} hideLabel nameKey="period" />} 
            />
            
            <Legend layout="horizontal" verticalAlign="bottom" align="center" />
            
            {/* Grouped Bars */}
            <Bar dataKey="Credit" fill="var(--color-Credit)" radius={[4, 4, 0, 0]} />
            <Bar dataKey="Debit" fill="var(--color-Debit)" radius={[4, 4, 0, 0]} />

            {/* Net Balance Line Overlay */}
            <Line 
              type="monotone" 
              dataKey="NetBalance" 
              stroke="var(--color-NetBalance)" 
              strokeWidth={3} 
              dot={{ fill: 'var(--color-NetBalance)' }}
            />
          </ComposedChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}