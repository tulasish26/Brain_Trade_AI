# BrainTrade AI - Data Analysis and Prediction Plan

## Project Goal

Build an end-to-end stock-market data analysis project using the cleaned
Indian stock dataset. The project will move through data preparation,
exploratory analysis, feature engineering, model-based prediction,
conclusion generation, and an interactive project dashboard.

The final dashboard will present:

- Raw and cleaned dataset summaries
- Stock price trends
- Returns, volatility, and risk
- Data-quality findings
- Prediction results and model confidence
- Key conclusions and limitations

## Stage 1 - Project Setup and Data Scope

### Objectives

- Define the stocks, period, and target variables to analyse.
- Identify the primary and supporting datasets.
- Establish reproducible folders, scripts, and output names.
- Configure environment variables only in ignored local `.env` files.

### Data Sources

- `stock_price_f.csv`: original OHLCV stock-price dataset
- `cleaned_stock_dataset.csv`: intermediate cleaned dataset
- `cleaned_stock_dataset_final.csv`: final cleaned dataset
- `schema.sql`: database structure
- Supabase: optional online storage and retrieval

### Expected Outputs

- A documented list of stock symbols and date ranges
- Dataset dimensions and column definitions
- A clear target for each analysis or prediction task
- A baseline environment and dependency setup

## Stage 2 - Data Cleaning and Data Quality Validation

### Objectives

- Remove duplicate and malformed records.
- Standardise dates, symbols, numbers, and column names.
- Detect and resolve missing OHLCV values.
- Identify invalid prices, zero-volume periods, splits, dividends, and
  holidays.
- Document every cleaning rule and record the number of corrected rows.

### Cleaning Tasks

- Parse dates consistently in the Indian stock-market timezone.
- Sort each stock by date.
- Remove exact and unintended duplicate records.
- Validate `open`, `high`, `low`, and `close` relationships.
- Recalculate or investigate `daily_return_pct`.
- Treat corporate actions and split-adjusted values explicitly.
- Mark outliers instead of silently deleting genuine market movements.
- Preserve traceability between raw, cleaned, and final datasets.

### Existing Cleaning Scripts

- `clean_stock_data.py`
- `audit_stock_data.py`

### Expected Outputs

- `cleaned_stock_dataset_final.csv`
- Cleaning summary
- Data-quality issues report
- Corporate-action review
- Extreme-return review
- Holiday-marker review
- Audit reports

## Stage 3 - Exploratory Data Analysis

### Objectives

- Understand price movements and market behaviour across stocks.
- Identify trends, cycles, risk, and relationships in the dataset.
- Separate historical findings from predictions.
- Generate visualisations that can later be embedded in the dashboard.

### Analysis Tasks

#### Historical performance

- Closing-price trends
- Daily, monthly, quarterly, and annual returns
- Cumulative return
- Rolling average prices
- Top gainers and top losers

#### Risk and return

- Annualised return
- Annualised volatility
- Sharpe and Sortino ratios
- Maximum drawdown
- Current drawdown
- Beta where a valid benchmark is available

#### Comparison analysis

- Compare multiple stocks over the same period
- Compare normalised performance
- Compare volatility and downside risk
- Compare correlations between stocks

#### Volume analysis

- Average trading volume
- Volume spikes
- Volume-to-price relationship
- 20-session volume strength

#### Volatility analysis

- Rolling volatility
- ATR from OHLC data
- Volatility changes across market phases
- Outlier periods

### Expected Outputs

- Historical-performance charts
- Risk-return table
- Stock-comparison charts
- Drawdown chart
- Volatility chart
- Written explanation of important observations

## Stage 4 - Feature Engineering

### Objectives

Convert cleaned OHLCV data into model-ready features without leaking
future information.

### Feature Groups

- Lagged closing prices
- Lagged returns
- Moving averages
- Rolling volatility
- Relative Strength Index
- Average True Range
- Volume averages and volume ratios
- Momentum indicators
- Calendar features
- Corporate-action flags

### Model-Preparation Rules

- Split data by time, not randomly.
- Fit transformations only on training data.
- Prevent future rows from entering training features.
- Store exact feature definitions.
- Record missing-feature handling.
- Retain a hold-out test period for evaluation.

### Expected Outputs

- Reusable feature-generation module
- Training and test datasets
- A documented feature dictionary
- Train/test date ranges

## Stage 5 - Stock Prediction and Model Evaluation

### Objectives

Build transparent baseline and machine-learning models, compare their
performance, and present honest predictions.

### Prediction Targets

- Next-session closing price
- Next-session direction: up, down, or neutral
- Short-term expected range
- Optional probability or confidence score

### Recommended Models

1. Naive previous-close baseline
2. Moving-average baseline
3. Linear or regularised regression
4. Random Forest or Gradient Boosting
5. Existing AI prediction engine

The same testing period must be used for every model.

### Evaluation Metrics

- Mean Absolute Error
- Root Mean Squared Error
- Directional accuracy
- Precision and recall for direction
- Confidence calibration
- Maximum prediction error

### Prediction Rules

- Predictions must use only information available before the target date.
- Never present synthetic or random values as model output.
- Show model limitations and uncertainty.
- Mark delayed or stale data clearly.
- Retrain only through a documented and reproducible process.

### Expected Outputs

- Trained and evaluated models
- Model-comparison table
- Test-period prediction chart
- Feature-importance or model-explanation output
- Prediction endpoint and response format

## Stage 6 - Conclusion and Business Interpretation

### Objectives

Convert technical findings into clear stock-market conclusions.

### Conclusion Topics

- Stocks with the strongest historical momentum
- Stocks with the highest or lowest risk
- Correlated stock groups
- High-volatility periods
- Maximum drawdown events
- Volume anomalies
- Model strengths and weaknesses
- Conditions in which predictions are unreliable

### Conclusion Rules

- Separate observed data from model inference.
- Do not provide guaranteed returns or false trading advice.
- State the selected period, data source, and methodology.
- Include missing-data and external-provider limitations.
- Provide a clear investment-risk disclaimer.

### Expected Outputs

- Executive summary
- Per-stock interpretation
- Comparison findings
- Prediction conclusion
- Risk and limitation section

## Stage 7 - Project Dashboard

### Objectives

Present the complete analysis in the existing BrainTrade AI interface
without rebuilding or changing the visual system.

### Dashboard Sections

1. Dataset overview
   - Stock count
   - Record count
   - Date range
   - Cleaning status

2. Stock selector
   - Search by symbol or company
   - Open and close dropdown states correctly
   - Update every panel for the selected stock

3. Historical performance
   - Price chart
   - Cumulative return
   - Volume chart

4. Risk and return
   - Annualised return
   - Volatility
   - Sharpe and Sortino ratios
   - Beta when available

5. Comparison
   - Normalised returns
   - Risk comparison
   - Correlation view

6. Drawdown
   - Running peak
   - Drawdown curve
   - Maximum drawdown

7. Volatility
   - Rolling volatility
   - ATR
   - Outlier markers

8. Prediction panel
   - Baseline and selected-model results
   - Predicted direction or value
   - Confidence and evaluation metrics
   - Data timestamp

9. AI explanation
   - Gemini graph-specific explanation
   - Keep the API key exclusively on the backend
   - Explain the actual displayed chart data

10. Final conclusions
    - Observed findings
    - Model findings
    - Risks and limitations

### Dashboard Requirements

- Preserve responsive existing UI styles
- Use loading, empty, unavailable, and error states
- Prevent panel failures from blanking the full dashboard
- Avoid duplicate API calls and expose refresh timestamps
- Keep external API failures separate from model or database failures

## Stage 8 - Backend API Implementation

### Required Services

- Dataset quality summary
- Available-stock retrieval
- Historical OHLCV retrieval
- Historical-performance analysis
- Risk-return calculation
- Stock comparison
- Drawdown calculation
- Volatility and ATR calculation
- Feature generation
- Prediction and model evaluation
- Graph explanation

### API Reliability

- Validate query parameters
- Return consistent error objects
- Use caching for expensive repeated calculations
- Use provider rate-limit handling
- Add backend health and data-source status endpoints
- Keep secrets outside source control

## Stage 9 - Testing and Validation

### Data Tests

- Verify raw-to-cleaned row counts
- Verify dates and symbols
- Verify OHLC relationships
- Verify return and outlier calculations
- Verify no duplicate stock/date rows

### Analysis Tests

- Compare calculations with independent sample calculations
- Test at least one large-cap and one small-cap stock
- Test missing dates and partial histories
- Test benchmark-unavailable cases

### Prediction Tests

- Verify chronological splitting
- Verify no future-data leakage
- Compare against baseline models
- Verify metrics for the documented test period

### Frontend Tests

- Build and TypeScript validation
- Browser-console validation
- Stock selection and repeated selection
- Loading, error, and empty states
- Responsive desktop and mobile layouts

## Stage 10 - Deployment

### Deployment Targets

- Frontend: Vercel
- Backend: Render
- Dataset storage: Supabase or bundled cleaned dataset

### Deployment Checklist

- Configure backend environment variables
- Never commit real `.env` values
- Configure frontend API URL for the deployed backend
- Configure CORS for the production frontend domain
- Verify database or CSV fallback behaviour
- Verify prediction and graph-insight endpoints
- Test the complete dashboard over HTTPS
- Check logs without exposing credentials

## Stage 11 - Final Documentation

Create final project documentation containing:

- Project title and objective
- Dataset description and cleaning methodology
- Exploratory findings
- Feature definitions
- Model comparison
- Prediction conclusions
- Dashboard guide
- Validation and test evidence
- Risks and limitations
- Setup and deployment instructions

## Final Acceptance Criteria

The project is complete when:

- The cleaned dataset is reproducible and traceable
- Analysis calculations are verified
- Prediction models use chronological validation
- Conclusions distinguish evidence from inference
- The dashboard renders actual stored or live data honestly
- Missing data and provider failures do not show fabricated values
- The frontend build and backend health checks pass
- Secrets are excluded from Git
- Local and deployed setup instructions are accurate
