
import React from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
} from 'react-native';

const ServiceModel = ({
  visible,
  onClose,
  orignalAmount,
  theme,
  onSubmit,
  selectedOperator
}) => {
  const rechargeAmount = Number(orignalAmount) || 0;
  const serviceCharge = Number(selectedOperator?.ISP) === 1 ? (rechargeAmount * Number(selectedOperator?.SCH)) / 100 : Number(selectedOperator?.SCH) || 0;
  const totalAmount = rechargeAmount + serviceCharge;

  const formatAmount = amount => `₹${amount.toFixed(2)}`;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}>
      <View
        style={{
          flex: 1,
          backgroundColor: 'rgba(0,0,0,0.45)',
          justifyContent: 'center',
          alignItems: 'center',
          padding: 20,
        }}>
        <View
          style={{
            width: '100%',
            backgroundColor: theme.colors.card,
            borderRadius: 18,
            padding: 24,
          }}>

          <Text
            style={{
              fontFamily: theme.typography.fontFamily.bold,
              fontSize: 20,
              color: theme.colors.text,
              marginBottom: 25,
              textAlign: 'center',
            }}>
            Recharge Summary
          </Text>

          {/* Recharge Amount */}
          <View style={stylesRow}>
            <Text style={labelStyle}>
              Recharge Amount
            </Text>
            <Text style={valueStyle}>
              {formatAmount(rechargeAmount)}
            </Text>
          </View>

          {/* Service Charge */}
          <View style={[stylesRow, {marginTop: 18}]}>
            <Text style={labelStyle}>
              Service Charge
            </Text>
            <Text style={[valueStyle, {color: '#16A34A'}]}>
              {formatAmount(serviceCharge)}
            </Text>
          </View>

          <View
            style={{
              borderTopWidth: 1,
              borderColor: theme.colors.border,
              borderStyle: 'dashed',
              marginVertical: 22,
            }}
          />

          {/* Total Amount */}
          <View style={stylesRow}>
            <Text
              style={{
                fontFamily: theme.typography.fontFamily.bold,
                fontSize: 16,
                color: theme.colors.text,
              }}>
              Total Amount
            </Text>
            <Text
              style={{
                fontFamily: theme.typography.fontFamily.bold,
                fontSize: 22,
                color: theme.colors.primary,
              }}>
              {formatAmount(totalAmount)}
            </Text>
          </View>

          {/* Buttons */}
          <View
            style={{
              flexDirection: 'row',
              gap: 12,
              marginTop: 30,
            }}>
            <TouchableOpacity
              onPress={onClose}
              style={{
                flex: 1,
                paddingVertical: 14,
                borderRadius: 10,
                borderWidth: 1,
                borderColor: theme.colors.border,
                alignItems: 'center',
              }}>
              <Text
                style={{
                  color: theme.colors.text,
                  fontFamily: theme.typography.fontFamily.medium,
                  fontSize: 15,
                }}>
                Cancel
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={onSubmit}
              style={{
                flex: 1,
                paddingVertical: 14,
                borderRadius: 10,
                backgroundColor: theme.colors.primary,
                alignItems: 'center',
              }}>
              <Text
                style={{
                  color: '#FFFFFF',
                  fontFamily: theme.typography.fontFamily.bold,
                  fontSize: 15,
                }}>
                Submit
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const stylesRow = {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
};

const labelStyle = {
  fontSize: 14,
  color: '#777777',
};

const valueStyle = {
  fontSize: 16,
  fontWeight: '600',
  color: '#222222',
};

export default ServiceModel;
