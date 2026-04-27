# Database Schema — First Pass

## users
- id
- email
- created_at
- role
- plan

## watchlists
- id
- user_id
- name
- created_at

## watchlist_assets
- id
- watchlist_id
- symbol
- added_at

## tracked_wallets
- id
- user_id
- address
- label
- chain
- created_at

## alerts
- id
- user_id
- type
- title
- body
- asset_symbol
- wallet_address
- is_read
- created_at

## market_briefings
- id
- user_id
- summary
- created_at

## paper_positions
- id
- user_id
- symbol
- side
- entry_price
- exit_price
- quantity
- status
- opened_at
- closed_at

## audit_logs
- id
- user_id
- action
- metadata
- created_at
