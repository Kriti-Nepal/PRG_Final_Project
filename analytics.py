import pandas as pd
import numpy as np
from datetime import datetime

def load_transactions(transactions: list) -> pd.DataFrame:
    if not transactions:
        return pd.DataFrame()
    df = pd.DataFrame(transactions)
    df['date'] = pd.to_datetime(df['date'])
    df['month'] = df['date'].dt.to_period('M').astype(str)
    df['day_of_week'] = df['date'].dt.day_name()
    return df

def get_summary(df: pd.DataFrame) -> dict:
    if df.empty:
        return {"total_income": 0, "total_expense": 0, "net_balance": 0, "savings_rate": 0}
    income = df[df['type'] == 'income']['amount'].sum()
    expense = df[df['type'] == 'expense']['amount'].sum()
    net = income - expense
    savings_rate = (net / income * 100) if income > 0 else 0
    return {
        "total_income": round(income, 2),
        "total_expense": round(expense, 2),
        "net_balance": round(net, 2),
        "savings_rate": round(savings_rate, 2)
    }

def get_category_breakdown(df: pd.DataFrame, txn_type: str = "expense") -> pd.DataFrame:
    filtered = df[df['type'] == txn_type]
    if filtered.empty:
        return pd.DataFrame()
    return filtered.groupby('category')['amount'].sum().reset_index().sort_values('amount', ascending=False)

def get_monthly_trend(df: pd.DataFrame) -> pd.DataFrame:
    if df.empty:
        return pd.DataFrame()
    return df.groupby(['month', 'type'])['amount'].sum().reset_index().sort_values('month')

def get_daily_spending(df: pd.DataFrame) -> pd.DataFrame:
    if df.empty:
        return pd.DataFrame()
    expenses = df[df['type'] == 'expense']
    return expenses.groupby(expenses['date'].dt.date)['amount'].sum().reset_index()

def detect_anomalies(df: pd.DataFrame) -> list:
    if df.empty:
        return []
    expenses = df[df['type'] == 'expense']
    if len(expenses) < 3:
        return []
    mean = expenses['amount'].mean()
    std = expenses['amount'].std()
    threshold = mean + 2 * std
    anomalies = expenses[expenses['amount'] > threshold]
    return anomalies[['title', 'amount', 'category', 'date']].to_dict('records')

def get_top_expenses(df: pd.DataFrame, n: int = 5) -> pd.DataFrame:
    if df.empty:
        return pd.DataFrame()
    return df[df['type'] == 'expense'].nlargest(n, 'amount')[['title', 'amount', 'category', 'date']]