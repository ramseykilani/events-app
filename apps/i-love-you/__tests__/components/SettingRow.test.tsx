import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';
import { SettingRow, SystemSettingRow } from '../../components/SettingRows';
import { SETTINGS, SETTINGS_BY_KEY, isSystemOwned } from '../../lib/channelSettings';

// Settings render from their registry definition: booleans as a whole-row
// switch, choices as chips. A new registry entry needs no new UI.
describe('SettingRow', () => {
  it('a boolean is one switch control that flips the value', () => {
    const onChange = jest.fn();
    const screen = render(
      <SettingRow def={SETTINGS_BY_KEY.read_receipts} value={false} busy={false} onChange={onChange} />
    );
    const sw = screen.getByRole('switch', { name: 'Read receipts' });
    expect(sw.props.accessibilityState).toMatchObject({ checked: false });
    fireEvent.press(sw);
    expect(onChange).toHaveBeenCalledWith(true);
  });

  it('a choice offers each option and explains the selected one', () => {
    const onChange = jest.fn();
    const screen = render(
      <SettingRow def={SETTINGS_BY_KEY.notify_level} value="quiet" busy={false} onChange={onChange} />
    );
    expect(screen.getByText('Lands in your notifications without a sound or banner.')).toBeTruthy();
    fireEvent.press(screen.getByLabelText('Notifications: Off'));
    expect(onChange).toHaveBeenCalledWith('none');
    // Re-choosing the selected option is not a write.
    fireEvent.press(screen.getByLabelText('Notifications: Deliver quietly'));
    expect(onChange).toHaveBeenCalledTimes(1);
  });
});

// The settings UI stays honest about who controls what: where the OS owns a
// setting (Android fixes a notification channel's sound at creation), the
// sheet offers the system's own page instead of chips that would do nothing.
describe('system-owned settings', () => {
  it('only the sound is system-owned, and only on Android', () => {
    const owned = (platform: string) => SETTINGS.filter((d) => isSystemOwned(d, platform)).map((d) => d.key);
    expect(owned('android')).toEqual(['notify_sound']);
    expect(owned('ios')).toEqual([]);
    expect(owned('web')).toEqual([]);
  });

  it('renders as one button into system settings', () => {
    const onPress = jest.fn();
    const def = SETTINGS_BY_KEY.notify_sound;
    const screen = render(
      <SystemSettingRow settingKey={def.key} label={def.systemOwned!.label} help={def.systemOwned!.help} onPress={onPress} />
    );
    fireEvent.press(screen.getByRole('button', { name: 'Sound and vibration, opens system settings' }));
    expect(onPress).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole('radiogroup')).toBeNull();
  });
});
