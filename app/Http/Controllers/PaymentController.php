<?php

namespace App\Http\Controllers;

use App\Models\Order;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;

class PaymentController extends Controller
{
    public function notification(Request $request)
    {
        $payload = $request->getContent();
        Log::info('Midtrans Notification received', ['payload' => $payload]);
        $notification = json_decode($payload);

        $validSignatureKey = hash("sha512", $notification->order_id . $notification->status_code . $notification->gross_amount . config('services.midtrans.server_key'));

        if ($notification->signature_key != $validSignatureKey) {
            Log::warning('Midtrans Invalid Signature', ['received' => $notification->signature_key, 'expected' => $validSignatureKey]);
            return response()->json(['message' => 'Invalid signature'], 403);
        }

        $transactionStatus = $notification->transaction_status;
        $type = $notification->payment_type;
        $order_id = $notification->order_id;
        $fraud = $notification->fraud_status;

        // Extract internal order ID: TRX-{ID}-{TIME}
        $parts = explode('-', $order_id);
        $orderId = $parts[1] ?? null;

        $order = Order::find($orderId);

        if (!$order) {
            return response()->json(['message' => 'Order not found'], 404);
        }

        if ($transactionStatus == 'capture') {
            if ($type == 'credit_card') {
                if ($fraud == 'challenge') {
                    $order->update(['status' => 'pending']);
                } else {
                    $order->update(['status' => 'processing']);
                }
            }
        } else if ($transactionStatus == 'settlement') {
            $order->update(['status' => 'processing']);
        } else if ($transactionStatus == 'pending') {
            $order->update(['status' => 'pending']);
        } else if ($transactionStatus == 'deny') {
            $order->update(['status' => 'cancelled']);
        } else if ($transactionStatus == 'expire') {
            $order->update(['status' => 'cancelled']);
        } else if ($transactionStatus == 'cancel') {
            $order->update(['status' => 'cancelled']);
        }

        Log::info("Order #{$order->id} status updated to {$order->status} (Midtrans: {$transactionStatus})");

        return response()->json(['message' => 'Success']);
    }
}
