module.exports = {
  ROLES: {
    SELLER: 'seller',
    CUSTOMER: 'customer',
    SALESMAN: 'salesman',
    DELIVERY_PERSON: 'delivery_person'
  },
  
  ORDER_STATUS: {
    PENDING: 'pending',
    ACCEPTED: 'accepted',
    REJECTED: 'rejected',
    PARTIALLY_ACCEPTED: 'partially_accepted',
    PACKED: 'packed',
    DISPATCHED: 'dispatched',
    OUT_FOR_DELIVERY: 'out_for_delivery',
    DELIVERED: 'delivered',
    RETURNED: 'returned'
  },
  
  DELIVERY_STATUS: {
    ASSIGNED: 'assigned',
    PICKED_UP: 'picked_up',
    OUT_FOR_DELIVERY: 'out_for_delivery',
    DELIVERED: 'delivered',
    RETURNED: 'returned'
  },
  
  COMPLAINT_CATEGORY: {
    DAMAGED: 'damaged',
    LATE: 'late',
    WRONG_ITEM: 'wrong_item',
    OTHERS: 'others'
  },
  
  COMPLAINT_STATUS: {
    OPEN: 'open',
    IN_PROGRESS: 'in_progress',
    RESOLVED: 'resolved',
    CLOSED: 'closed'
  },
  
  SALES_ORDER_STATUS: {
    PENDING: 'pending',
    CONFIRMED: 'confirmed',
    DISPATCHED: 'dispatched',
    DELIVERED: 'delivered'
  },
  
  PROOF_TYPE: {
    IMAGE: 'image',
    SIGNATURE: 'signature'
  }
};
