;; NFT Collection Contract

(impl-trait .nft-trait.nft-trait)

(define-non-fungible-token nft-collection uint)

(define-data-var last-token-id uint u0)
(define-map token-uris uint (string-ascii 256))

(define-constant contract-owner tx-sender)

(define-public (mint (recipient principal) (token-uri (string-ascii 256)))
  (let ((token-id (+ (var-get last-token-id) u1)))
    (asserts! (is-eq tx-sender contract-owner) (err u100))
    (try! (nft-mint? nft-collection token-id recipient))
    (map-set token-uris token-id token-uri)
    (var-set last-token-id token-id)
    (ok token-id)))

(define-public (transfer (token-id uint) (sender principal) (recipient principal))
  (begin
    (asserts! (is-eq tx-sender sender) (err u101))
    (nft-transfer? nft-collection token-id sender recipient)))

(define-read-only (get-last-token-id)
  (ok (var-get last-token-id)))

(define-read-only (get-token-uri (token-id uint))
  (ok (map-get? token-uris token-id)))

(define-read-only (get-owner (token-id uint))
  (ok (nft-get-owner? nft-collection token-id)))