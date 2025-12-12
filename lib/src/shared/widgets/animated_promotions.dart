import 'package:flutter/material.dart';

/// Animated promotions banner widget
class AnimatedPromotions extends StatefulWidget {
  final List<String> promotions;

  const AnimatedPromotions({
    super.key,
    this.promotions = const [
      'Free delivery on orders above ₹500',
      'New user? Get 10% off your first order!',
      'Flash sale: Up to 50% off on selected items',
    ],
  });

  @override
  State<AnimatedPromotions> createState() => _AnimatedPromotionsState();
}

class _AnimatedPromotionsState extends State<AnimatedPromotions> {
  int _currentIndex = 0;

  @override
  void initState() {
    super.initState();
    _startAnimation();
  }

  void _startAnimation() {
    Future.delayed(const Duration(seconds: 3), () {
      if (mounted) {
        setState(() {
          _currentIndex = (_currentIndex + 1) % widget.promotions.length;
        });
        _startAnimation();
      }
    });
  }

  @override
  Widget build(BuildContext context) {
    if (widget.promotions.isEmpty) return const SizedBox.shrink();

    return AnimatedSwitcher(
      duration: const Duration(milliseconds: 300),
      child: Container(
        key: ValueKey(_currentIndex),
        padding: const EdgeInsets.symmetric(vertical: 12, horizontal: 16),
        decoration: BoxDecoration(
          color: Theme.of(context).colorScheme.primaryContainer,
          borderRadius: BorderRadius.circular(8),
        ),
        child: Row(
          children: [
            Icon(
              Icons.local_offer,
              color: Theme.of(context).colorScheme.onPrimaryContainer,
            ),
            const SizedBox(width: 8),
            Expanded(
              child: Text(
                widget.promotions[_currentIndex],
                style: TextStyle(
                  color: Theme.of(context).colorScheme.onPrimaryContainer,
                  fontWeight: FontWeight.w500,
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }
}
